import React from 'react';
import { Container, Text, Button } from 'native-base';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import { useInjectReducer, useInjectSaga } from 'redux-injectors';
import { getPaymentMethodsAction } from './actions';
import { makeSelectPaymentMethods, makeSelectLoading } from './selectors';
import reducer from './reducer';
import saga from './saga';
import PaymentMethodsModal from '../../components/PaymentMethodsModal';
import { openModalAction } from '../../components/PaymentMethodsModal/actions';
import useTheme from 'hooks/useTheme';
import ListItem from 'components/ListItem';
const stateSelector = createStructuredSelector({
  paymentMethods: makeSelectPaymentMethods,
  loading: makeSelectLoading,
});

const key = 'paymentTypes';

const PaymentTypes = ({ withoutUI = false }) => {
  const theme = useTheme();
  useInjectSaga({ key, saga });
  useInjectReducer({ key, reducer });
  const { paymentMethods, loading } = useSelector(stateSelector);
  const dispatch = useDispatch();
  const [refresh, setRefresh] = useState(false);
  const [submit, setSubmit] = useState(false);
  useEffect(() => {
    getPaymentTypes();
  }, [refresh]);

  const getPaymentTypes = () => dispatch(getPaymentMethodsAction());

  const openAddpaymentModal = () => {
    dispatch(openModalAction({}));
    setSubmit(false);
  };

  const openModifypaymentModal = (paymentMethod: any) =>
    dispatch(openModalAction(paymentMethod));

  if (withoutUI) return <></>;
  return (
    <>
      <View style={styles.content}>
        <Button
          style={{
            borderRadius: 4,
            width: '98%',
            marginLeft: '1%',
            marginTop: '2%',
            backgroundColor: theme.colors.primary,
          }}
          onPress={() => {
            if (!submit) {
              setSubmit(true);
              openAddpaymentModal();
            }
          }}>
          <Text>Add Payment</Text>
        </Button>
        {/* {!loading ? (
          paymentMethods.map((paymentMethod) => {
            return (
              <ListItem
                label={paymentMethod?.name}
                key={(paymentMethod) => paymentMethod.id}
                isProtected={['cash', 'card'].includes(
                  paymentMethod?.name.toLocaleLowerCase(),
                )}
                onPress={() => {
                  !['cash', 'card'].includes(
                    paymentMethod?.name.toLocaleLowerCase(),
                  ) && openModifypaymentModal(paymentMethod);
                }}
                style={{
                  marginVertical: 3,
                  width: '95%',
                  alignSelf: 'center',
                }}
              />
            );
          })
        ) : (
          <ActivityIndicator size={'large'}></ActivityIndicator>
        )} */}
      </View>
      <PaymentMethodsModal setRefresh={setRefresh} refresh={refresh} />
    </>
  );
};

const styles = StyleSheet.create({
  content: { flex: 1, paddingHorizontal: 12 },
  sectionContainer: { marginTop: 20 },
});

export default PaymentTypes;
