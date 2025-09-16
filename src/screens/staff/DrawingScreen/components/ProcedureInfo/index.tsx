import {
  Text,
  TouchableOpacity,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Modal from 'react-native-modal';
import { Picker } from '@react-native-picker/picker';
import useStaffListSlice from 'containers/StaffList/slice';
import { useDispatch, useSelector } from 'react-redux';
import { selectStaffList } from 'containers/StaffList/slice/selectors';
import { getStaffAction } from 'containers/StaffList/slice/actions';
import CustomText from 'components/CustomText';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import moment from 'moment';
import useTheme from 'hooks/useTheme';
import {
  selectClient,
  selectClientForms,
} from 'containers/CurrentClient/slice/selectors';
import { request } from 'utils';
import { RoundButton } from 'components/RoundButton';

const ProcedureInfo = ({
  procedureName,
  setProcedureName,
  notes,
  setNotes,
  setSelectedOptions,
  selectedOptions,
  showModal,
  setShowModal,
  date,
}) => {
  useStaffListSlice();
  const styles = makeStyles();
  const theme = useTheme();
  const dispatch = useDispatch();

  const staffList = useSelector(selectStaffList);
  const forms = useSelector(selectClientForms);
  useEffect(() => {
    dispatch(getStaffAction({}));
  }, []);
  const client = useSelector(selectClient);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function start() {
      const {
        data: { data: dataBookings },
      } = await request.runAction('get_appointments', {
        client_id: client.id,
      });
      setBookings(dataBookings);
    }

    start();
  }, []);
  useEffect(() => {
    if (staffList && staffList.length > 0) {
      handleOptionChange('staff', staffList[0].id);
    }
  }, [staffList]);

  const handleOptionChange = (optionName, value) => {
    setSelectedOptions((prevOptions) => ({
      ...prevOptions,
      [optionName]: value,
    }));
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={500}>
      <Modal
        isVisible={showModal}
        style={{
          flex: 1,
          backgroundColor: theme.colors.background,
          justifyContent: 'flex-start',
          alignItems: 'center',
        }}>
        <ScrollView style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: theme.space.xs,
            }}>
            <View>
              <CustomText style={styles.text}>Procedure Information</CustomText>
            </View>
            <RoundButton
              saveButton
              title={'Done'}
              style={styles.saveButton}
              onPress={() => setShowModal(false)}
            />
          </View>
          <View style={styles.inputContainer}>
            <View style={{ width: '20%' }}>
              <Text>Procedure name: </Text>
            </View>
            <TextInput
              style={[styles.input]}
              onChangeText={(text) => setProcedureName(text)}
              value={procedureName}
              placeholder="Enter text here"
            />
          </View>
          <View style={styles.inputContainer}>
            <View style={{ width: '20%' }}>
              <Text>Procedure date: </Text>
            </View>
            <TextInput
              editable={false}
              style={[styles.input]}
              value={date}
              placeholder="Enter text here"
            />
          </View>
          <View style={styles.inputContainer}>
            <View style={{ width: '20%' }}>
              <Text>Staff: </Text>
            </View>
            <View style={styles.picker}>
              <Picker
                selectedValue={selectedOptions.staff}
                onValueChange={(value) => handleOptionChange('staff', value)}>
                <Picker.Item label="Select a Staff" value="" />

                {staffList.map((item, index) => (
                  <Picker.Item
                    key={index}
                    label={item.full_name}
                    value={item.id}
                  />
                ))}
              </Picker>
            </View>
          </View>
          <View style={styles.inputContainer}>
            <View style={{ width: '20%' }}>
              <Text>Signed consent form: </Text>
            </View>
            <View style={styles.picker}>
              <Picker
                selectedValue={selectedOptions.form}
                onValueChange={(value) => handleOptionChange('form', value)}>
                <Picker.Item label="Select a signed form" value="" />
                {forms.map((item, index) => {
                  let {
                    name,
                    client_consent_form_signed_on,
                    client_consent_form_id,
                  } = item;
                  let formattedDate = moment(
                    client_consent_form_signed_on,
                  ).format('DD/MM/YYYY hh:mm A');

                  return (
                    <Picker.Item
                      key={index}
                      label={name + ' ' + formattedDate}
                      value={client_consent_form_id}
                    />
                  );
                })}
              </Picker>
            </View>
          </View>
          <View style={styles.inputContainer}>
            <View style={{ width: '20%' }}>
              <Text>Related Booking: </Text>
            </View>
            <View style={styles.picker}>
              <Picker
                selectedValue={selectedOptions.booking}
                onValueChange={(value) => handleOptionChange('booking', value)}>
                <Picker.Item label="Select Booking" value="" />
                {bookings.map((item, index) => {
                  let { title, date, time, id } = item;
                  let formattedDate = moment(date, 'YYYY-MM-DD').format(
                    'DD/MM/YYYY',
                  );
                  let formattedTime = moment(time, 'HH:mm').format('hh:mm A');
                  let labelInfo = `${title} ${formattedDate} ${formattedTime}`;
                  return (
                    <Picker.Item key={index} label={labelInfo} value={id} />
                  );
                })}
              </Picker>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <View style={{ width: '20%' }}>
              <Text>Notes</Text>
            </View>
            <TextInput
              style={[styles.input, { height: 80 }]} // Adjust the height as needed
              multiline
              numberOfLines={3} // Specify the desired number of lines
              onChangeText={(text) => setNotes(text)}
              value={notes}
              placeholder="Enter notes here"
            />
          </View>
        </ScrollView>
      </Modal>
    </KeyboardAvoidingView>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  text: {
    fontSize: theme.fontSizes.large,
    color: theme.colors.textColor,
    fontWeight: 'bold',
    textAlign: 'center',
    margin: theme.space.s,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    margin: theme.space.xxs,
    paddingHorizontal: theme.space.xs,
  },
  input: {
    padding: theme.space.xs,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    fontSize: theme.fontSizes.small,
    letterSpacing: 0.3,
    borderRadius: 5,
    width: '78%',
    marginLeft: theme.space.xs,
  },
  picker: {
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    borderRadius: 5,
    width: '78%',
    marginLeft: theme.space.xs,
  },
  modal: {
    backgroundColor: theme.colors.background,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.space.xs,
    marginHorizontal: theme.space.l,
  },
}));
export default ProcedureInfo;
