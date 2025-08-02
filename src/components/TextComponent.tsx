import React from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { fontFamilies } from '../constants/fontFamilies';
import { colors } from '../constants/colors';

interface TextComponentProps {
  text: string;
  size?: number;
  font?: string;
  color?: string;
  flex?: number;
  styles?: StyleProp<TextStyle>;
}

const TextComponent = ({
  text,
  size,
  font,
  color,
  flex,
  styles,
}: TextComponentProps) => {
  return (
    <Text
      style={[
        globalStyles.text,
        {
          fontSize: size ?? 14,
          fontFamily: font ?? fontFamilies.regular,
          color: color ?? colors.desc,
          flex: flex ?? 1,
        },
        styles,
      ]}
    >
      {text}
    </Text>
  );
};

export default TextComponent;
