import React from 'react';

import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';

export const ListItem = ({ label, onPress }) => {
  return (
    <>
      <TouchableOpacity onPress={onPress} style={styles.container}>
        <Text>{label}</Text>
      </TouchableOpacity>
      <View style={{ height: 1, backgroundColor: '#e9e9e9' }} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
});

export default ListItem;
