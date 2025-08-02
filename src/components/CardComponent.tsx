import { View, Text, StyleProp, ViewStyle } from 'react-native';
import React from 'react';
import { globalStyles } from '../styles/globalStyles';

interface CardComponentProps {
  children: React.ReactNode;
  bgColor?: string;
  styles?: StyleProp<ViewStyle>;
}

const CardComponent = ({ children, bgColor, styles }: CardComponentProps) => {
  return (
    <View style={[globalStyles.inputContainer, { padding: 12 }, styles]}>
      {children}
    </View>
  );
};

export default CardComponent;
