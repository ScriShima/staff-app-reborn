import useTheme from 'hooks/useTheme';
import React from 'react';
import { View, ViewPropTypes } from 'react-native';

const Separator = () => {
  const theme = useTheme();
  return (
    <View
      style={{
        height: 0.5,
        backgroundColor: theme.colors.contrast,
      }}
    />
  );
};

export default Separator;
