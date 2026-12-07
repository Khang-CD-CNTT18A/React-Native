
import React, { useState, useEffect, useRef, useCallback } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  AppState,
  Alert
} from 'react-native';

import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Header from './components/Header';
import LocationInfo from './components/LocationInfo';
import TrackingControls from './components/TrackingControls';
import TripSummary from './components/TripSummary';
import HistoryCard from './components/HistoryCard';

const HISTORY_KEY = 'GPS_TRIP_HISTORY';

// Tính khoảng cách giữa hai tọa độ theo công thức Haversine
const calculateDistance = (point1, point2) => {
  const toRad = value => value * Math.PI / 180;
  const R = 6371000;

  const dLat = toRad(point2.latitude - point1.latitude);
  const dLon = toRad(point2.longitude - point1.longitude);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(point1.latitude)) *
    Math.cos(toRad(point2.latitude)) *
    Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export default function App() {
  const [location, setLocation] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [distance, setDistance] = useState(0);
  const [route, setRoute] = useState([]);
  const [history, setHistory] = useState([]);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const watcherRef = useRef(null);
  const trackingRef = useRef(false);
  const routeRef = useRef([]);
  const distanceRef = useRef(0);

  // Tải lịch sử đã lưu
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const saved = await AsyncStorage.getItem(HISTORY_KEY);

        if (saved) {
          setHistory(JSON.parse(saved));
        }
      } catch (error) {
        console.log('Lỗi tải lịch sử:', error);
      }
    };

    loadHistory();
  }, []);

  // Lưu lịch sử mỗi khi thay đổi
  useEffect(() => {
    AsyncStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(history)
    ).catch(error => console.log('Lỗi lưu lịch sử:', error));
  }, [history]);

  // Cập nhật vị trí mới
  const handleNewLocation = useCallback((position) => {
    const newPoint = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
      timestamp: position.timestamp
    };

    setLocation(newPoint);

    const previous = routeRef.current;

    if (previous.length > 0) {
      const lastPoint = previous[previous.length - 1];
      const addedDistance = calculateDistance(lastPoint, newPoint);

      // Bỏ qua các biến động GPS rất nhỏ
      if (addedDistance >= 2) {
        distanceRef.current += addedDistance;
      }
    }

    const updatedRoute = [...previous, newPoint];

    routeRef.current = updatedRoute;
    setRoute(updatedRoute);
    setDistance(distanceRef.current);
  }, []);

  // Bắt đầu theo dõi GPS
  const startWatcher = useCallback(async () => {
    if (watcherRef.current || !trackingRef.current) return;

    try {
      watcherRef.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 3000,
          distanceInterval: 5
        },
        handleNewLocation
      );
    } catch (error) {
      console.log('Lỗi theo dõi GPS:', error);
      Alert.alert('Lỗi GPS', 'Không thể theo dõi vị trí hiện tại.');
    }
  }, [handleNewLocation]);

  // Bắt đầu hành trình
  const startTrip = async () => {
    if (trackingRef.current) return;

    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== 'granted') {
        setPermissionDenied(true);

        Alert.alert(
          'Chưa được cấp quyền vị trí',
          'GPSApp cần quyền truy cập vị trí để theo dõi hành trình. Hãy cấp quyền trong phần cài đặt ứng dụng.'
        );

        return;
      }

      setPermissionDenied(false);

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });

      const firstPoint = {
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
        accuracy: current.coords.accuracy,
        timestamp: current.timestamp
      };

      routeRef.current = [firstPoint];
      distanceRef.current = 0;

      setRoute([firstPoint]);
      setDistance(0);
      setLocation(firstPoint);

      trackingRef.current = true;
      setTracking(true);

    } catch (error) {
      Alert.alert(
        'Không lấy được vị trí',
        'Hãy kiểm tra GPS và thử lại.'
      );
      console.log(error);
    }
  };

  // Dừng hành trình và lưu lịch sử
  const stopTrip = async () => {
    if (!trackingRef.current) return;

    trackingRef.current = false;
    setTracking(false);

    if (watcherRef.current) {
      watcherRef.current.remove();
      watcherRef.current = null;
    }

    const savedRoute = routeRef.current;

    if (savedRoute.length === 0) return;

    const trip = {
      id: Date.now().toString(),
      startTime: savedRoute[0].timestamp,
      endTime: Date.now(),
      distance: distanceRef.current,
      pointCount: savedRoute.length,
      points: savedRoute
    };

    setHistory(prev => [trip, ...prev]);

    Alert.alert(
      'Đã kết thúc hành trình',
      `Quãng đường: ${
        trip.distance >= 1000
          ? (trip.distance / 1000).toFixed(2) + ' km'
          : trip.distance.toFixed(1) + ' m'
      }\nĐã lưu vào lịch sử.`
    );

    routeRef.current = [];
    distanceRef.current = 0;

    setRoute([]);
    setDistance(0);
  };

  // Quản lý theo dõi khi ứng dụng chuyển nền / hoạt động
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async nextState => {
        if (nextState === 'background' || nextState === 'inactive') {
          if (watcherRef.current) {
            watcherRef.current.remove();
            watcherRef.current = null;
          }
        }

        if (nextState === 'active' && trackingRef.current) {
          startWatcher();
        }
      }
    );

    return () => subscription.remove();
  }, [startWatcher]);

  // Bắt đầu watcher khi trạng thái tracking chuyển thành true
  useEffect(() => {
    if (tracking) {
      startWatcher();
    }

    return () => {
      if (!tracking && watcherRef.current) {
        watcherRef.current.remove();
        watcherRef.current = null;
      }
    };
  }, [tracking, startWatcher]);

  // Sao chép thông tin hành trình
  const copyTrip = async trip => {
    const text = [
      'GPSAPP - THÔNG TIN HÀNH TRÌNH',
      `Bắt đầu: ${new Date(trip.startTime).toLocaleString('vi-VN')}`,
      `Kết thúc: ${new Date(trip.endTime).toLocaleString('vi-VN')}`,
      `Quãng đường: ${trip.distance.toFixed(1)} mét`,
      `Số vị trí: ${trip.pointCount}`,
      '',
      'Danh sách tọa độ:',
      ...trip.points.map((point, index) =>
        `${index + 1}. ${point.latitude}, ${point.longitude}`
      )
    ].join('\n');

    try {
      await Clipboard.setStringAsync(text);
      Alert.alert('Thành công', 'Đã sao chép thông tin hành trình.');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép hành trình.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#111111" />

      <Header />

      <ScrollView contentContainerStyle={styles.content}>
        {permissionDenied && (
          <Text style={styles.warning}>
            ⚠️ Ứng dụng chưa được cấp quyền vị trí.
          </Text>
        )}

        <LocationInfo location={location} />

        <TrackingControls
          tracking={tracking}
          onStart={startTrip}
          onStop={stopTrip}
        />

        <TripSummary
          distance={distance}
          pointCount={route.length}
        />

        <Text style={styles.sectionTitle}>
          LỊCH SỬ HÀNH TRÌNH
        </Text>

        {history.length === 0 ? (
          <Text style={styles.empty}>
            Chưa có hành trình nào được lưu.
          </Text>
        ) : (
          history.map(trip => (
            <HistoryCard
              key={trip.id}
              trip={trip}
              onCopy={() => copyTrip(trip)}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111'
  },
  content: {
    padding: 16,
    paddingBottom: 40
  },
  sectionTitle: {
    color: '#D4AF37',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 5
  },
  empty: {
    color: '#999999',
    textAlign: 'center',
    padding: 25,
    backgroundColor: '#242424',
    borderRadius: 10
  },
  warning: {
    color: '#FFCC66',
    backgroundColor: '#493A1D',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12
  }
});
