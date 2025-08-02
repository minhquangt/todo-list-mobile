import React from 'react';
import { View } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

interface SectionComponentProps {
  children: React.ReactNode;
}

const SectionComponent = ({ children }: SectionComponentProps) => {
  return <View style={globalStyles.section}>{children}</View>;
};

export default SectionComponent;
