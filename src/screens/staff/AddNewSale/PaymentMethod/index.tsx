import { Picker } from '@react-native-picker/picker';

import React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import {
  processCartItemsAction,
  closeModalAction,
  processGenericPaymentAction,
} from '../redux/actions';
import {
  makeSelectPayload,
  makeSelectPaymentPayload,
  makeSelectIsPaymentModalOpen,
  makeSelectLoading as makeSelectLoadingPayment,
} from '../../AddNewSale/redux/selectors';
import {
  makeSelectCardProducts,
  makeSelectTotalPrice,
  makeSelectTotalTax,
} from '../../AddedProductsList/selectors';
import { StyleSheet, TouchableOpacity, View, Image } from 'react-native';
import { PaymentTypesAdapter } from './PaymentTypesAdapter';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Modal from 'react-native-modal';
import ModalBox from './ModalBox';
import { StripeWebViewModal } from 'components/StripeWebViewModal';
import useTheme from 'hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { request } from 'utils';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import { TextInput } from 'react-native';
import useAddNewSaleSlice from '../redux';
import { SCREENS } from 'navigators/constants';
import CustomText from 'components/CustomText';
import { cleanUpAction as cleanUpActionSale } from 'screens/staff/AddNewSale/redux/actions';
import { cleanUpAction } from 'containers/AddedProductsList/actions';

const paymentBaseUrl =
  'https://server3.clinicsoftware.com/mobile_api_payments/stripe_payment/';

const stateSelector = createStructuredSelector({
  servicesProducts: makeSelectCardProducts,
  checkoutPayload: makeSelectPayload,
  paymentPayload: makeSelectPaymentPayload,
  isPaymentModalOpen: makeSelectIsPaymentModalOpen,
  loadingPayment: makeSelectLoadingPayment,
  // totalPrice: makeSelectTotalPrice,
  // totalTax: makeSelectTotalTax,
});

export const PaymentMethod = ({
  route,
}: {
  route: { params: { totalPrice: any; totalTax: any } };
}) => {
  useAddNewSaleSlice();
  const {
    servicesProducts,
    checkoutPayload,
    paymentPayload,
    isPaymentModalOpen,
  } = useSelector(stateSelector);
  const dispatch = useDispatch();
  const theme = useTheme();
  const navigation = useNavigation();
  const currency = useSelector(selectCurrency);
  useSafeAreaInsets();
  const { hash: paymentHash } = paymentPayload || {};
  const { totalPrice, totalTax } = route.params;
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState();
  const [showPaySense, setShowPaySense] = useState(false);
  const [terminalsAPIData, setTerminalsAPIData] = useState([]);
  const [terminals, setTerminals] = useState([]);
  const [selectedTerminal, setSelectedT] = useState('');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statuses, setStatuses] = useState('');
  const [loops, setLoops] = useState(0);
  const [cancelled, setCancelled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  console.log(totalPrice, 'PRICE');
  console.log(totalTax.toFixed(2), 'TAX');

  useEffect(() => {
    if (selectedPaymentMethod) {
      processCart();
    }
  }, [selectedPaymentMethod]);

  const onPressCardPayment = () => {
    dispatch(processCartItemsAction({}));
  };

  const onPressGenericPayment = () => {
    console.log('Вызвалась вот эта хуйня generic');
    dispatch(
      processGenericPaymentAction({
        payment_method: selectedPaymentMethod?.id,
      }),
    );
  };

  const onRequestClose = () => dispatch(closeModalAction());

  const onSuccessPayment = (event: { nativeEvent: { data: any } }) => {
    let data = JSON.parse(event?.nativeEvent?.data || '{}');

    if (data?.error === null) {
      onRequestClose();
      Toast.show({
        text1: 'Payment was processed successfully.',
        type: 'success',
        visibilityTime: 5000,
      });
      dispatch(
        processGenericPaymentAction({
          payment_method: selectedPaymentMethod?.id,
        }),
      );
      navigation.navigate(SCREENS.TODAY, {});
    }
  };

  const processCart = () => {
    const selectedMethod =
      { card: onPressCardPayment }[
        selectedPaymentMethod?.name?.toLocaleLowerCase()
      ] || onPressGenericPayment;

    console.log(selectedMethod && selectedMethod(), 'SELECTED METHOD');
    // selectedMethod && selectedMethod();
  };

  const handlePaySense = async () => {
    console.log('handlePaySense------------------------------------------');
    try {
      const { data: res } = await request.runAction(
        'paymentsense_getTerminals',
        {},
      );
      let list = [];
      for (const prop in res.data) {
        list.push({ value: prop, label: `${prop} (${res.data[prop].status})` });
      }
      setTerminalsAPIData(res.data);
      setTerminals(list);
      setSelectedT(list[0].value);
      setShowPaySense(true);
      dispatch(cleanUpAction());
      dispatch(cleanUpActionSale());
    } catch (err) {
      console.error(err);
    }
  };

  const handlePaySenseCheckout = async () => {
    console.log(
      'handlePaySenseCheckout-----------------------------------------------------',
    );
    try {
      const cart_Views = servicesProducts?.map((View: any) => {
        return { ...View, quantity: 1 };
      });
      const client_id = checkoutPayload?.client?.clientId;
      const { data } = await request.runAction('process_cart_generic', {
        payment_method: 'paymentsense',
        tpi: selectedTerminal,
        cart_Views,
        client_id,
      });
      await handlePaySenseStatuses(
        cart_Views,
        client_id,
        selectedTerminal,
        data.response.requestId,
        data.log_uuid,
        data.log_group_uuid,
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handlePaySenseStatuses = async (
    cart_Views: any,
    client_id: any,
    tpi: string,
    request_id: any,
    log_uuid: any,
    log_group_uuid: any,
  ) => {
    console.log(
      'handlePaySenseStatuses---------------------------------------------',
    );
    setShowStatusModal(true);
    let status = '';
    let statusList = '';
    try {
      let loop = setInterval(async () => {
        const { data } = await request.runAction('getTransaction', {
          tpi,
          request_id,
          log_uuid,
          log_group_uuid,
        });
        if (data.response.notifications[0] !== status) {
          status = data.response.notifications[0];
          let parsedStatus = status.replace(/_/g, ' ');
          statusList = statusList.replace(/^/, parsedStatus + '\n');
          setTimeout(() => setStatuses(statusList), 500);
          if (status === 'TRANSACTION_FINISHED') {
            clearInterval(loop);
            setTimeout(() => {
              statusList = statusList.replace(
                /^/,
                data.response.transaction + '\n',
              );
              setStatuses(statusList);
            }, 500);
            if (data.response.transaction === 'SUCCESSFUL') {
              await handleSuccess(
                cart_Views,
                client_id,
                tpi,
                request_id,
                log_uuid,
                log_group_uuid,
              );
            } else {
              Toast.show({
                text1: 'Transaction unsuccessful. Please try again.',
                visibilityTime: 5000,
                type: 'error',
              });
              setCancelled(true);
            }
          }
        }
      }, 1000);

      setLoops(loop);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSuccess = async (
    cart_Views: any,
    client_id: any,
    tpi: any,
    request_id: any,
    log_uuid: any,
    log_group_uuid: any,
  ) => {
    console.log('handleSuccess-------------------------------------------');
    try {
      console.log(
        cart_Views,
        'car_views',
        client_id,
        'client_it',
        tpi,
        'tpi',
        'paymentssense_request_id',
        request_id,
        'paymentssense_log_uuid',
        log_uuid,
        'paymentssense_log_group_uuid',
        log_group_uuid,
      );
      const response = await request.runAction('process_cart_generic', {
        payment_method: 'paymentsense',
        cart_Views,
        client_id,
        tpi,
        paymentssense_request_id: request_id,
        paymentssense_log_uuid: log_uuid,
        paymentssense_log_group_uuid: log_group_uuid,
      });

      if (['success', 'OK', 'ok'].includes(response?.type)) {
        setTimeout(() => {
          setShowStatusModal(false);
          setIsOpen(true);
        }, 1000);
      } else {
        Toast.show({
          text1: 'Failed to process payment.',
          type: 'error',
          visibilityTime: 3000,
        });

        setTimeout(() => {
          navigation.goBack();
          navigation.goBack();
          navigation.navigate('Activity');
        }, 500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <View>
        <View style={styles.sectionView}>
          <CustomText style={styles.title}>Payment:</CustomText>

          <CustomText style={styles.subTitle}>
            {currency?.prefix}
            {(+totalPrice).toFixed(2)}
          </CustomText>
        </View>
        <View style={{ paddingVertical: 24 }}>
          <PaymentTypesAdapter
            onPressMethod={setSelectedPaymentMethod}
            selectedMethode={selectedPaymentMethod?.name?.toLocaleLowerCase()}
            handlePaySense={handlePaySense}
          />
        </View>
      </View>
      <>
        <StripeWebViewModal
          isModalOpen={isPaymentModalOpen}
          uri={`${paymentBaseUrl}/${paymentHash}`}
          closeModal={onRequestClose}
          onMessage={onSuccessPayment}
        />
      </>
      <ModalBox
        isOpen={isOpen}
        position="bottom"
        style={styles.mBox}
        onClosed={() => {
          setIsOpen(false);
          navigation.navigate('Activity');
        }}>
        <View style={styles.paymentSuccessfulPopup}>
          <Image
            source={require('assets/tick-complete.png')}
            style={styles.tickCompleteImage}
            resizeMode={'cover'}
          />
          <CustomText style={styles.bigBoldText}>
            Transaction Completed
          </CustomText>
          <CustomText style={styles.completedDescription}>
            Sale of {currency?.prefix}
            {(+totalPrice + +totalTax).toFixed(2)} has been paid.
          </CustomText>
        </View>
      </ModalBox>
      <Modal
        animationType="slide"
        transparent={true}
        visible={showPaySense}
        onRequestClose={() => setShowPaySense(false)}
        onBackdropPress={() => setShowPaySense(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <CustomText style={styles.modalText}>
              Payment: {currency?.prefix}
              {(+totalPrice + +totalTax).toFixed(2)}
            </CustomText>
            <CustomText
              style={{
                marginLeft: 20,
                marginBottom: 5,
                marginTop: 15,
                alignSelf: 'flex-start',
                fontSize: 15,
              }}>
              PDQ Terminal
            </CustomText>
            <View style={{ borderRadius: 4, marginLeft: 15 }}>
              <Picker
                selectedValue={selectedTerminal}
                onValueChange={(val) => setSelectedT(val)}
                style={{ height: 50 }}>
                {terminals.map((View: any) => (
                  <Picker.Item
                    label={View.label}
                    value={View.value}
                    key={View.value}
                  />
                ))}
              </Picker>
            </View>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: theme.colors.primary }]}
              onPress={() => {
                if (terminalsAPIData[selectedTerminal].status === 'BUSY') {
                  Toast.show({
                    text1:
                      'Terminal is busy. Try again later or use another terminal.',
                    visibilityTime: 5000,
                    type: 'error',
                  });
                  setShowPaySense(false);
                  return;
                }
                setShowPaySense(false);
                handlePaySenseCheckout().then((_) => {});
              }}>
              <CustomText style={styles.textStyle}>Checkout</CustomText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Modal
        animationType="slide"
        transparent={true}
        visible={showStatusModal}
        onRequestClose={() => {
          clearInterval(loops);
          setStatuses('');
          setShowStatusModal(false);
        }}
        onBackdropPress={() => {
          clearInterval(loops);
          setStatuses('');
          setShowStatusModal(false);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <CustomText style={styles.modalText}>
              PDQ Terminal: {selectedTerminal}
            </CustomText>
            {cancelled ? (
              <CustomText
                style={{
                  marginLeft: 10,
                  marginBottom: 10,
                  marginTop: 15,
                  alignSelf: 'flex-start',
                  fontSize: 15,
                }}>
                Transaction failed, please try again
              </CustomText>
            ) : (
              <CustomText
                style={{
                  marginLeft: 10,
                  marginBottom: 10,
                  marginTop: 15,
                  alignSelf: 'flex-start',
                  fontSize: 15,
                }}>
                Please follow the instructions on the terminal
              </CustomText>
            )}
            <View style={{ borderRadius: 4, height: 200, marginBottom: 15 }}>
              <TextInput
                onChangeText={(value) => {
                  setStatuses(value);
                }}
                editable={false}
                value={statuses}
                multiline={true}
              />
            </View>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={[
                  styles.button,
                  { backgroundColor: theme.colors.primary },
                ]}
                onPress={() => {
                  clearInterval(loops);
                  setStatuses('');
                  setShowStatusModal(false);
                }}>
                <CustomText style={styles.textStyle}>Cancel</CustomText>
              </TouchableOpacity>
              {cancelled && (
                <TouchableOpacity
                  style={[
                    styles.button,
                    { backgroundColor: theme.colors.primary },
                  ]}
                  onPress={() => {
                    setStatuses('');
                    setShowStatusModal(false);
                    setCancelled(false);
                    handlePaySense().then((_) => {});
                  }}>
                  <CustomText style={styles.textStyle}>Try Again</CustomText>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  sectionView: {
    paddingHorizontal: 12,
    marginTop: 20,
    justifyView: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: { fontWeight: 'bold', fontSize: 20 },
  subTitle: { fontSize: 16 },
  centeredView: {
    flex: 1,
    justifyView: 'center',
    alignViews: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 35,
    paddingHorizontal: 15,
    alignViews: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    marginTop: 7,
    width: 100,
    marginHorizontal: 5,
  },
  textStyle: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    alignSelf: 'flex-start',
    marginLeft: 17,
    fontSize: 18,
  },
  mBox: {
    width: '100%',
    height: 400,
  },
  paymentSuccessfulPopup: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'column',
    alignViews: 'center',
    justifyView: 'center',
  },
  tickCompleteImage: {
    marginBottom: 20,
    width: 100,
    height: 100,
  },
  bigBoldText: {
    fontSize: 21,
  },
  completedDescription: {
    paddingHorizontal: 20,
    paddingVertical: 5,
    textAlign: 'center',
    fontSize: 15,
  },
});

export default PaymentMethod;
