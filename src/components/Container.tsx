import React from 'react';
import { ScrollView } from 'react-native';
import { globalStyles } from '../styles/globalStyles';

interface ContainerProps {
  title?: string;
  back?: boolean;
  right?: React.ReactNode;
  children: React.ReactNode;
}

const Container = ({ title, back, right, children }: ContainerProps) => {
  return <ScrollView style={globalStyles.container}>{children}</ScrollView>;
};

export default Container;
