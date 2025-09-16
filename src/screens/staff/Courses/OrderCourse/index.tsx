import React, { useState, useEffect } from 'react';
import { View, DeviceEventEmitter, TextInput } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Header, FooterButton, Loader } from '@clinic/components';
import { SafeAreaView } from 'react-native';
import styles from './Style';
import { useDispatch } from 'react-redux';
import { addProductAction } from 'Containers/AddedProductsList/actions';
import { useNavigation } from '@react-navigation/native';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';
import { request } from 'utils';
import IconComponent from 'components/IconComponent/IconComponent';

const METHODS = [
  { value: 'full', label: 'Full Payment' },
  { value: 'installments', label: 'In Installments' },
];

const OrderCourse = ({ route }: { route: { params: { course: any } } }) => {
  const theme = useTheme();
  const { course } = route.params || {};
  const navigation = useNavigation();
  const [price, setPrice] = useState('');
  const [myStaff, setMyStaff] = useState('');
  const [payment, setPayment] = useState('full'); // This is either full or installments

  const [PLANS, setPLANS] = useState([]);
  const [plan, setPlan] = useState(2); // Start with 2 intallments
  const [firstInstall, setFirstInstall] = useState(0); // First installment price
  const [installPrice, setInstallPrice] = useState(0); // The price of the other installments

  const [load, setLoad] = useState(true);
  const [isOneInstall, setIsOneInstall] = useState(false);

  /* eslint-disable no-unused-vars */
  const dispatch = useDispatch();
  /* eslint-enable no-unused-vars */

  useEffect(() => {
    initData().then((_) => {});

    window.replaceStaffListener = DeviceEventEmitter.addListener(
      'update_staff',
      (staff) => {
        setMyStaff(staff);
      },
    );

    return () => {
      window.replaceStaffListener.remove();
    };
  }, []);

  const initData = async () => {
    computePlans();

    let myID = await AsyncStorage.getItem('@id');

    const staffDetails = await request.runAction('get_staff_id', {
      staff_id: myID,
    });

    setMyStaff(staffDetails.data);

    if (course.price) {
      setPrice(parseFloat(course.price).toFixed(2));
      setFirstInstall((course.price / plan).toString());
      setInstallPrice((course.price / plan).toString());
      setLoad(false);
    } else {
      setPrice(parseFloat(course.first_session_price).toFixed(2));
      setFirstInstall((course.first_session_price / plan).toString());
      setInstallPrice((course.first_session_price / plan).toString());
      setLoad(false);
    }
  };

  const computePlans = () => {
    if (Number(navigation.getParam('num_payments')) < 2) {
      setIsOneInstall(true);
      return;
    }

    let list = [];
    for (let i = 2; i <= navigation.getParam('num_payments'); i++) {
      list.push({ value: i, label: `${i} installments` });
    }
    setPLANS(list);
  };

  const priceChange = (price) => {
    setPrice(price);
    setFirstInstall(parseFloat(price / plan).toFixed(2));
    setInstallPrice(parseFloat(price / plan).toFixed(2));
  };

  const planChange = (plan) => {
    setPlan(plan);
    setFirstInstall(parseFloat(price / plan).toFixed(2));
    setInstallPrice(parseFloat(price / plan).toFixed(2));
  };

  const firstInstallChange = (firstInstall) => {
    setFirstInstall(firstInstall);
    setInstallPrice(parseFloat((price - firstInstall) / (plan - 1)).toFixed(2));
  };

  const handleSelect = () => {
    if (payment === 'full') {
      let obj = {
        id: course.cms_id,
        title: course.title,
        type: 'course',
        quantity: 1,
        pay_full: 1,
        price: price,
        payment_type: payment,
      };

      dispatch(addProductAction(obj));
    } else {
      let obj = {
        id: course.cms_id,
        title: course.title,
        type: 'course',
        quantity: 1,
        pay_full: 0,
        price: price,
        price2: installPrice,
        payment_type: payment,
        first_installment: firstInstall,
        num_payments: plan,
        sessions_used: 0,
      };

      dispatch(addProductAction(obj));
    }

    // dispatch(
    //   addProductAction({
    //     ...course,
    //     // id: course.id,
    //     type: 'course',
    //     quantity: 1,
    //     price,
    //     payment_type: payment,
    //     first_installment: firstInstall,
    //     num_payments: plan,
    //     sessions_used: 0,
    //   })
    // );
    navigation.navigate('PublicBookingAddNewSale');
  };

  return (
    <View>
      <Header title="Order Package" />

      <Loader isLoading={load}>
        <View>
          <CustomText style={styles.inputLabel}>Full Price</CustomText>
          <View regular style={styles.input}>
            <TextInput
              onChangeText={(value) => priceChange(value)}
              placeholder={'Course Price'}
              placeholderTextColor={theme.colors.contrast}
              keyboardType="numeric"
              value={price}
            />
          </View>

          <CustomText style={styles.inputLabel}>Staff</CustomText>
          <View
            style={styles.input}
            onPress={() =>
              navigation.navigate('PublicBookingAppointmentEditSelectStaff')
            }>
            <TextInput value={myStaff.full_name} disabled={true} />
            <IconComponent
              name="arrow-forward-ios"
              iconSet="MaterialIcons"
              style={styles.arrowNext}
            />
          </View>

          <CustomText style={styles.inputLabel}>Payment Method</CustomText>
          <View
            regular
            style={[
              styles.input,
              isOneInstall && { backgroundColor: theme.colors.background },
            ]}>
            <Picker
              selectedValue={payment}
              onValueChange={(value) => setPayment(value)}
              style={{ height: 50 }}
              enabled={!isOneInstall}>
              {METHODS.map((item) => (
                <Picker.Item
                  label={item.label}
                  value={item.value}
                  key={`${item.label}`}
                />
              ))}
            </Picker>
          </View>

          {payment === 'installments' && (
            <>
              <CustomText style={styles.inputLabel}>Payment Plan</CustomText>
              <View regular style={styles.input}>
                <Picker
                  selectedValue={plan}
                  onValueChange={(value) => planChange(value)}
                  style={{ height: 50 }}>
                  {PLANS.map((item) => (
                    <Picker.Item
                      label={item.label}
                      value={item.value}
                      key={`${item.label}`}
                    />
                  ))}
                </Picker>
              </View>

              <CustomText style={styles.inputLabel}>
                First Installment
              </CustomText>
              <View regular style={styles.input}>
                <TextInput
                  onChangeText={(value) => firstInstallChange(value)}
                  placeholder={'value'}
                  placeholderTextColor={theme.colors.contrast}
                  keyboardType="numeric"
                  value={firstInstall}
                />
              </View>

              <CustomText style={styles.inputLabel}>
                Installment Price
              </CustomText>
              <View regular style={styles.input}>
                <TextInput
                  keyboardType="numeric"
                  value={installPrice}
                  disabled={true}
                  style={{ backgroundColor: theme.colors.background }}
                />
              </View>

              <View style={{ height: 15 }} />
            </>
          )}
        </View>

        <SafeAreaView>
          <FooterButton primaryTitle="Charge" primaryOnPress={handleSelect} />
        </SafeAreaView>
      </Loader>
    </View>
  );
};

export default OrderCourse;
