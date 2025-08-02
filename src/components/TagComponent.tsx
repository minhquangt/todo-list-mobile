import {
  View,
  Text,
  ViewStyle,
  StyleProp,
  TextStyle,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import TextComponent from './TextComponent';
import { globalStyles } from '../styles/globalStyles';
import { colors } from '../constants/colors';

interface TagComponentProps {
  text: string;
  color?: string;
  tagStyles?: StyleProp<ViewStyle>;
  textStyles?: StyleProp<TextStyle>;
  onPress?: () => void;
}

const TagComponent = ({
  text,
  color,
  tagStyles,
  textStyles,
  onPress,
}: TagComponentProps) => {
  return (
    <TouchableOpacity
      style={[
        globalStyles.tag,
        tagStyles,
        {
          backgroundColor: color ?? colors.blue,
        },
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      <TextComponent text={text} styles={textStyles} />
    </TouchableOpacity>
  );
};

export default TagComponent;
