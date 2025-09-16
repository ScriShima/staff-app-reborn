import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';

export const ListItem = ({ label, onPress, isProtected = false, ...props }) => {
  return (
    <>
      <TouchableOpacity
        onPress={onPress}
        disabled={isProtected}
        {...props}
        style={[styles.container, props?.style && { ...props.style }]}>
        <CustomText style={{ fontSize: 19 }}>{label}</CustomText>
        {isProtected && (
          <IconComponent
            name="lock"
            iconSet="Feather"
            size={20}
            style={{ marginRight: 12 }}
          />
        )}
      </TouchableOpacity>
      <View style={{ height: 1, backgroundColor: '#e9e9e9' }} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default ListItem;
