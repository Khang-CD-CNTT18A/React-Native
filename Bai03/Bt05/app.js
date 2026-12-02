
import React, { useEffect, useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  AppState,
} from 'react-native';

import NetInfo from '@react-native-community/netinfo';

import StatusCard from './components/StatusCard';
import EventHistory from './components/EventHistory';

export default function App() {
  const [appStatus, setAppStatus] = useState(
    AppState.currentState || 'active'
  );

  const [network, setNetwork] = useState({
    isConnected: null,
    type: 'unknown',
    isInternetReachable: null,
  });

  const [events, setEvents] = useState([]);

  const previousAppState = useRef(
    AppState.currentState || 'active'
  );

  const previousNetwork = useRef(null);
  const eventId = useRef(0);

  // Ghi nhận sự kiện mới, chỉ giữ 5 sự kiện gần nhất
  const addEvent = (message) => {
    const newEvent = {
      id: `${Date.now()}-${eventId.current++}`,
      message,
      time: new Date().toLocaleString('vi-VN'),
    };

    setEvents((current) =>
      [newEvent, ...current].slice(0, 5)
    );
  };

  // Theo dõi trạng thái Foreground và Background
  useEffect(() => {
    addEvent('DeviceStateApp đã khởi động');

    const subscription = AppState.addEventListener(
      'change',
      (nextState) => {
        const previous = previousAppState.current;

        setAppStatus(nextState);

        if (
          previous === 'active' &&
          (nextState === 'background' || nextState === 'inactive')
        ) {
          addEvent('Ứng dụng chuyển sang Background');
        }

        if (
          (previous === 'background' || previous === 'inactive') &&
          nextState === 'active'
        ) {
          addEvent('Ứng dụng quay lại Foreground');
        }

        previousAppState.current = nextState;
      }
    );

    return () => {
      subscription.remove();
    };
  }, []);

  // Theo dõi trạng thái kết nối mạng
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setNetwork({
        isConnected: state.isConnected,
        type: state.type,
        isInternetReachable: state.isInternetReachable,
      });

      const currentNetwork = {
        isConnected: state.isConnected,
        type: state.type,
      };

      const previous = previousNetwork.current;

      if (previous === null) {
        addEvent(
          state.isConnected
            ? `Đã kết nối mạng: ${state.type}`
            : 'Thiết bị hiện không có kết nối mạng'
        );
      } else if (
        previous.isConnected !== currentNetwork.isConnected ||
        previous.type !== currentNetwork.type
      ) {
        if (state.isConnected) {
          addEvent(`Đã kết nối mạng: ${state.type}`);
        } else {
          addEvent('Đã mất kết nối mạng');
        }
      }

      previousNetwork.current = currentNetwork;
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Xác định trạng thái ứng dụng
  const appValue =
    appStatus === 'active'
      ? 'Foreground'
      : appStatus === 'background'
      ? 'Background'
      : 'Inactive';

  const appDescription =
    appStatus === 'active'
      ? 'Ứng dụng đang hoạt động'
      : appStatus === 'background'
      ? 'Ứng dụng đang chạy nền'
      : 'Ứng dụng đang tạm dừng';

  // Xác định trạng thái mạng
  const connected = network.isConnected === true;
  const networkColor = connected ? '#16A34A' : '#DC2626';

  const networkValue =
    network.isConnected === null
      ? 'Đang kiểm tra...'
      : connected
      ? 'Đã kết nối'
      : 'Mất kết nối';

  const networkDescription =
    connected
      ? `Loại kết nối: ${network.type}`
      : 'Vui lòng kiểm tra Wi-Fi hoặc dữ liệu di động';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>DEVICE STATE APP</Text>
        <Text style={styles.subtitle}>
          THEO DÕI TRẠNG THÁI THIẾT BỊ
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <StatusCard
          title="Trạng thái ứng dụng"
          value={appValue}
          description={appDescription}
          color={appStatus === 'active' ? '#16A34A' : '#D97706'}
          icon="📱"
        />

        <StatusCard
          title="Trạng thái kết nối mạng"
          value={networkValue}
          description={networkDescription}
          color={networkColor}
          icon="🌐"
        />

        {connected && network.isInternetReachable === false && (
          <Text style={styles.warning}>
            Thiết bị đã kết nối mạng nhưng chưa truy cập được Internet.
          </Text>
        )}

        <EventHistory events={events} />

        <Text style={styles.footer}>
          DeviceStateApp - React Native
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFF6FF',
  },
  header: {
    backgroundColor: '#1D4ED8',
    paddingTop: 55,
    paddingBottom: 23,
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#DBEAFE',
    fontSize: 12,
    marginTop: 6,
  },
  content: {
    padding: 18,
  },
  warning: {
    color: '#B45309',
    backgroundColor: '#FEF3C7',
    padding: 12,
    borderRadius: 9,
    marginBottom: 15,
    fontSize: 13,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginBottom: 15,
    fontSize: 12,
  },
});
