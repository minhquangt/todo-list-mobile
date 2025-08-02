import React from 'react';
import { colors } from '../constants/colors';
import { fontFamilies } from '../constants/fontFamilies';
import TextComponent from './TextComponent';

interface TitleComponentProps {
  text: string;
  size?: number;
  font?: string;
  color?: string;
}

const TitleComponent = ({ text, size, font, color }: TitleComponentProps) => {
  return (
    <TextComponent
      text={text}
      size={size ?? 20}
      font={font ?? fontFamilies.semiBold}
      color={color ?? colors.text}
    />
  );
};

export default TitleComponent;
