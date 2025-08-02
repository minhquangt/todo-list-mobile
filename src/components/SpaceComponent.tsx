import { View, Text } from 'react-native';
import React from 'react';

interface SpaceComponentProps {
  height?: number;
  width?: number;
}

const SpaceComponent = ({ height, width }: SpaceComponentProps) => {
  return <View style={{ height, width }} />;
};

export default SpaceComponent;
