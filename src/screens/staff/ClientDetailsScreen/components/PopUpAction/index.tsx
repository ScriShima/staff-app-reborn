import {
  View,
  Text,
  Animated,
  StyleSheet,
  Easing,
  Modal,
  Pressable,
} from 'react-native';
import React, { useEffect, useRef } from 'react';
import useTheme from 'hooks/useTheme';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function ActionPopUp({ visible, onClose, deleteProfile }: any) {
  const scale = useRef(new Animated.Value(0)).current;
  const theme = useTheme();
  const styles = makeStyles(theme);

  useEffect(() => {
    if (visible) {
      Animated.timing(scale, {
        toValue: 1,
        useNativeDriver: true,
        duration: 200,
        easing: Easing.linear,
      }).start();
    } else {
      Animated.timing(scale, {
        toValue: 0,
        useNativeDriver: true,
        duration: 200,
        easing: Easing.linear,
      }).start();
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible}>
      <SafeAreaProvider
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {visible && <View style={styles.overlay}></View>}
        <Animated.View
          style={[
            styles.popup,
            {
              transform: [{ scale }],
              opacity: scale.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 1],
              }),
            },
          ]}>
          <View style={styles.headerView}>
            <Text style={styles.headerText}>Attention</Text>
          </View>
          <View style={styles.messageView}>
            <Text style={styles.messageText}>
              Are you sure you want to delete this contact?
            </Text>
          </View>
          <View style={styles.rowViewButtons}>
            <Pressable
              onPress={() => {
                onClose();
              }}>
              <Text style={styles.text}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                deleteProfile();
                onClose();
              }}>
              <Text style={[styles.text, { color: theme.colors.primary }]}>
                Delete Contact
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </SafeAreaProvider>
    </Modal>
  );
}

const makeStyles = (theme: any) =>
  StyleSheet.create({
    popup: {
      width: '80%',
      height: '20%',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.background,
      borderRadius: 3,
      position: 'absolute',
    },
    overlay: {
      flex: 1,
      width: '100%',
      height: '100%',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    rowViewButtons: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      paddingVertical: 10,
      paddingHorizontal: 10,
    },
    text: {
      color: 'black',
      fontSize: 18,
    },
    messageView: {
      width: '100%',
      alignItems: 'center',
      paddingHorizontal: 60,
    },
    headerView: {
      width: '100%',
      paddingVertical: 10,
      paddingHorizontal: 10,
      backgroundColor: theme.colors.primary,
      borderTopStartRadius: 3,
      borderTopEndRadius: 3,
    },
    headerText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'white',
    },
    messageText: {
      fontSize: 18,
      color: theme.colors.textColor,
    },
  });
