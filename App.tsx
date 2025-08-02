import { View, StyleSheet, Text } from 'react-native';
import React from 'react';
import { fontFamilies } from './src/constants/fontFamilies';

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello</Text>
      <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Hello</Text>
      <Text style={styles.description}>Xin chào các bạn</Text>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontFamily: fontFamilies.bold,
  },
  description: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
  },
});
