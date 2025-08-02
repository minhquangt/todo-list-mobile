import React from 'react';
import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

interface RowComponentProps {
  children: React.ReactNode;
  justify?:
    | 'space-between'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'space-around'
    | 'space-evenly'
    | undefined;
  onPress?: () => void;
  styles?: StyleProp<ViewStyle>;
}

const RowComponent = ({
  children,
  justify,
  onPress,
  styles,
}: RowComponentProps) => {
  const localStyles = [
    globalStyles.row,
    {
      justifyContent: justify ? justify : 'center',
    },
    styles,
  ];
  return onPress ? (
    <TouchableOpacity onPress={onPress}>
      <View style={localStyles}>{children}</View>
    </TouchableOpacity>
  ) : (
    <View style={localStyles}>{children}</View>
  );
};

export default RowComponent;
