import { View, Text, SafeAreaView } from 'react-native';
import React from 'react';
import VerifaiComponent from 'components/VerifaiComponent/VerifaiComponent';

export default function PassportVerificationScreen() {
  return (
    <SafeAreaView style={{ flex: 1, height: '100%' }}>
      <VerifaiComponent></VerifaiComponent>
    </SafeAreaView>
  );
}
