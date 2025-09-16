import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Modal, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useInjectReducer, useInjectSaga } from 'redux-injectors';
import { createStructuredSelector } from 'reselect';
import {
  closeModalAction,
  addPaymentMethodAction,
  deletePaymentMethodAction,
  modifyPaymentMethodAction,
  fillPayloadAction,
} from './actions';
import {
  makeSelectIsPaymentMethodModalOpen,
  makeSelectPayload,
  makeSelectLoading,
} from './selectors';
import reducer from './reducer';
import saga from './saga';
import { RoundButton } from 'components/RoundButton';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import CustomText from 'components/CustomText';

const stateSelector = createStructuredSelector({
  isOpen: makeSelectIsPaymentMethodModalOpen,
  payload: makeSelectPayload,
  loading: makeSelectLoading,
});

const key = 'paymentMethodsModal';

export const PaymentMethodsModal = ({ setRefresh, refresh }) => {
  useInjectReducer({ key, reducer });
  useInjectSaga({ key, saga });

  const theme = useTheme();
  const styles = makeStyles();

  /* eslint-disable no-unused-vars */
  const { isOpen, payload, loading } = useSelector(stateSelector);
  const dispatch = useDispatch();
  /* eslint-enable no-unused-vars */

  const insets = useSafeAreaInsets();

  const closeModal = () => {
    setRefresh(!refresh);
    dispatch(closeModalAction());
  };

  const onSave = async () => {
    let added_by = await AsyncStorage.getItem('@id');
    dispatch(
      addPaymentMethodAction({
        ...payload,
        added_by,
        alias: snakeCase(payload?.name),
      }),
    );
  };
  const onEdit = () => {
    dispatch(modifyPaymentMethodAction({ ...payload }));
  };
  const onDelete = () => {
    dispatch(deletePaymentMethodAction({ ...payload }));
  };

  const snakeCase = (string) => {
    return string
      ? string
          .replace(/\W+/g, ' ')
          .split(/ |\B(?=[A-Z])/)
          .map((word) => word.toLowerCase())
          .join('_')
      : '';
  };

  return (
    <Modal visible={isOpen} transparent animationType="slide">
      <View style={[styles.container, { marginTop: insets.top }]}>
        <View style={styles.header}>
          <CustomText style={styles.headerTitle}>
            {payload?.id ? 'Edit' : 'New'} payment Type
          </CustomText>
          <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
            <IconComponent
              size={20}
              name="close"
              iconSet="MaterialIcons"
              style={styles.navIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={{ paddingHorizontal: 12, paddingVertical: 20 }}>
          <CustomText style={styles.floatingLabel}>
            Payment type name:
          </CustomText>
          <View
            style={{
              borderColor: theme.colors.activeTintColor,
              borderTopColor: theme.colors.activeTintColor,
              marginTop: 5,
            }}>
            <TextInput
              value={payload?.name}
              onChangeText={(name) => {
                dispatch(fillPayloadAction({ ...payload, name }));
              }}
            />
          </View>
        </View>
        {loading ? (
          <ActivityIndicator></ActivityIndicator>
        ) : (
          <>
            <RoundButton
              saveButton
              title="Save"
              onPress={() => {
                if (payload?.id) {
                  onEdit();
                  setTimeout(() => {
                    closeModal();
                  }, 500);
                } else {
                  onSave().then((_) => {
                    setTimeout(() => {
                      closeModal();
                    }, 500);
                  });
                }
              }}
              style={styles.button}
              disabled={loading}
            />

            <RoundButton
              saveButton
              title="Cancel"
              onPress={closeModal}
              style={[styles.button, styles.secondaryButton]}
              disabled={loading}
            />

            {payload?.id && (
              <RoundButton
                saveButton
                title="Delete"
                onPress={() => {
                  onDelete();
                  setTimeout(() => {
                    closeModal();
                  }, 500);
                }}
                style={[styles.button, styles.dangerButton]}
                disabled={loading}
              />
            )}
          </>
        )}
      </View>
    </Modal>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: 'white',
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
  },
  header: { flexDirection: 'row', justifyContent: 'center' },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    alignSelf: 'center',
  },
  navIcon: {
    fontSize: 28,
    alignSelf: 'flex-end',
  },
  closeButton: {
    padding: 4,
  },
  sectionContainer: { marginTop: 20 },
  button: {
    backgroundColor: theme.colors.primary,
    marginHorizontal: 12,
    marginTop: 8,
  },
  secondaryButton: {
    backgroundColor: theme.colors.background,
  },
  secondaryButtonText: {
    color: theme.colors.primary,
  },
  dangerButton: {
    backgroundColor: theme.colors.error,
  },
  floatingLabel: { marginTop: 10 },
}));

export default PaymentMethodsModal;
