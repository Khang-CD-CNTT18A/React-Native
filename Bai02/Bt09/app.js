
import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar
} from 'react-native';

import DeckCard from './components/DeckCard';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';

const decks = [
  {
    id: 1,
    title: 'English cơ bản',
    subtitle: 'Từ vựng giao tiếp hằng ngày',
    color: '#6558E8',
    words: [
      { en: 'Hello', vi: 'Xin chào' },
      { en: 'Beautiful', vi: 'Xinh đẹp' },
      { en: 'Friend', vi: 'Bạn bè' },
      { en: 'Family', vi: 'Gia đình' },
      { en: 'School', vi: 'Trường học' },
      { en: 'Computer', vi: 'Máy tính' },
      { en: 'Love', vi: 'Tình yêu' },
      { en: 'Happy', vi: 'Hạnh phúc' },
      { en: 'Travel', vi: 'Du lịch' },
      { en: 'Success', vi: 'Thành công' },
    ],
  },
  {
    id: 2,
    title: 'Technology',
    subtitle: 'Từ vựng về công nghệ',
    color: '#00A896',
    words: [
      { en: 'Software', vi: 'Phần mềm' },
      { en: 'Hardware', vi: 'Phần cứng' },
      { en: 'Network', vi: 'Mạng máy tính' },
      { en: 'Database', vi: 'Cơ sở dữ liệu' },
      { en: 'Website', vi: 'Trang web' },
      { en: 'Keyboard', vi: 'Bàn phím' },
      { en: 'Internet', vi: 'Mạng Internet' },
      { en: 'Program', vi: 'Chương trình' },
      { en: 'Application', vi: 'Ứng dụng' },
      { en: 'Technology', vi: 'Công nghệ' },
    ],
  },
];

export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [marks, setMarks] = useState({});

  const startDeck = (deck) => {
    setSelectedDeck(deck);
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setMarks({});
  };

  const markWord = (type) => {
    setMarks(prev => ({ ...prev, [index]: type }));
  };

  const nextCard = () => {
    setFlipped(false);
    if (index < selectedDeck.words.length - 1) {
      setIndex(index + 1);
    } else {
      setCompleted(true);
    }
  };

  const previousCard = () => {
    if (index > 0) {
      setIndex(index - 1);
      setFlipped(false);
    }
  };

  const remembered = Object.values(marks)
    .filter(x => x === 'remember').length;

  const review = Object.values(marks)
    .filter(x => x === 'review').length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>FLASHCARD</Text>
        <Text style={styles.headerSub}>HỌC TỪ VỰNG THÔNG MINH</Text>
      </View>

      {!selectedDeck ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.welcome}>Xin chào! 👋</Text>
          <Text style={styles.heading}>Hôm nay bạn muốn học gì?</Text>
          <Text style={styles.description}>
            Chọn một bộ từ vựng để bắt đầu học tiếng Anh.
          </Text>

          {decks.map(deck => (
            <DeckCard
              key={deck.id}
              deck={deck}
              onPress={() => startDeck(deck)}
            />
          ))}

          <Text style={styles.footer}>
            Học mỗi ngày - Tiến bộ mỗi ngày ✨
          </Text>
        </ScrollView>
      ) : completed ? (
        <ScrollView contentContainerStyle={styles.content}>
          <ResultSummary
            remembered={remembered}
            review={review}
            total={selectedDeck.words.length}
            onRestart={() => startDeck(selectedDeck)}
            onHome={() => setSelectedDeck(null)}
          />
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => setSelectedDeck(null)}>
            <Text style={styles.back}>← Chọn bộ từ khác</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>{selectedDeck.title}</Text>

          <ProgressBar
            current={index + 1}
            total={selectedDeck.words.length}
          />

          <Text style={styles.counter}>
            FLASHCARD {index + 1} / {selectedDeck.words.length}
          </Text>

          <Flashcard
            word={selectedDeck.words[index]}
            flipped={flipped}
            onFlip={() => setFlipped(!flipped)}
            color={selectedDeck.color}
          />

          <Text style={styles.hint}>👆 Chạm vào thẻ để lật mặt</Text>

          <StudyControls
            onRemember={() => markWord('remember')}
            onReview={() => markWord('review')}
            onPrevious={previousCard}
            onNext={nextCard}
            isLast={index === selectedDeck.words.length - 1}
            index={index}
          />

          {marks[index] && (
            <Text style={styles.marked}>
              {marks[index] === 'remember'
                ? '✓ Bạn đã đánh dấu: Đã nhớ'
                : '↻ Bạn đã đánh dấu: Cần ôn tập'}
            </Text>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6FF' },
  header: {
    backgroundColor: '#fff',
    paddingTop: 48,
    paddingBottom: 18,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#E8E9F3',
  },
  logo: {
    color: '#6558E8',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
  },
  headerSub: {
    color: '#9999AE',
    fontSize: 10,
    marginTop: 4,
    letterSpacing: 2,
  },
  content: { padding: 22, paddingBottom: 40 },
  welcome: { fontSize: 17, color: '#77778E', marginTop: 15 },
  heading: {
    fontSize: 23,
    fontWeight: '800',
    color: '#25264B',
    marginTop: 8,
    marginBottom: 8,
  },
  description: {
    color: '#88889C',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 25,
  },
  footer: { textAlign: 'center', color: '#9999AA', marginTop: 20 },
  back: { color: '#6558E8', fontWeight: 'bold', marginBottom: 12 },
  counter: {
    textAlign: 'center',
    color: '#9999AA',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 15,
    letterSpacing: 2,
  },
  hint: {
    textAlign: 'center',
    color: '#9999AA',
    marginTop: 17,
    marginBottom: 25,
    fontSize: 13,
  },
  marked: {
    textAlign: 'center',
    color: '#6558E8',
    marginTop: 18,
    fontWeight: 'bold',
  },
});
