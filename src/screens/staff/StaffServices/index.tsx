import { ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import StaffServicesItem from './StaffServicesItem';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-native-date-picker';
import useTheme from 'hooks/useTheme';
import moment from 'moment';
import DatePickerComponent from '../Appointment/components/DatePicker';
import useStaffListSlice from 'containers/StaffServices/slice';
import {
  selectStaffServices,
  selectStaffServicesChecked,
} from 'containers/StaffServices/slice/selectors';
import {
  addStaffAclAction,
  getStaffAction,
  getStaffCheckedAction,
  removeStaffAclAction,
} from 'containers/StaffServices/slice/actions';
import { RoundButton } from 'components/RoundButton';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { Toast } from 'react-native-toast-message/lib/src/Toast';

type StaffServicesI = {
  route: {
    params: {
      staff_id: string;
    };
  };
};

export default function StaffServices({ route }: StaffServicesI) {
  useStaffListSlice();
  const theme = useTheme();
  const dispatch = useDispatch();
  const staffServicesList = useSelector(selectStaffServices);
  const staffServicesCheckedList = useSelector(selectStaffServicesChecked);

  const user = useSelector(selectUser);

  const { staff_id } = route.params;

  useEffect(() => {
    dispatch(
      getStaffAction({
        salon_id: user.reference_data.salon,
        staff_id: staff_id,
      }),
    );
    dispatch(
      getStaffCheckedAction({
        salon_id: user.reference_data.salon,
        staff_id: staff_id,
      }),
    );
  }, []);

  const realServiceList: {
    checked: boolean;
    id: string;
    acl_id: string;
    name: string;
    duration: string;
    price: string;
    section_name: string;
    category_name: string | null;
  }[] = [];
  staffServicesList?.forEach((item) => {
    const a = staffServicesCheckedList?.find((el) => el.id === item.id);

    return realServiceList.push({ ...item, checked: !!a ? true : false });
  });

  return (
    <>
      {console.log(staffServicesList, 'LIST------------------------------')}
      <ScrollView>
        {staffServicesCheckedList &&
          staffServicesList &&
          realServiceList?.map((item) => {
            return (
              <StaffServicesItem
                checkedProp={item.checked}
                onChange={(bool) => {
                  if (bool) {
                    dispatch(
                      addStaffAclAction({
                        services_id: item.id,
                        staff_id: staff_id,
                      }),
                    );
                  } else
                    dispatch(
                      removeStaffAclAction({
                        services_id: item.id,
                        staff_id: staff_id,
                      }),
                    );
                }}
                description={item.category_name}
                name={item.name}
                duration={item.duration}
              />
            );
          })}
      </ScrollView>
      <RoundButton
        saveButton
        onPress={() => {
          Toast.show({
            text1: 'Permissions updated sucessfuly',
            visibilityTime: 5000,
          });
        }}
        style={{ paddingVertical: theme.space.s, margin: theme.space.s }}
        title="Update"
      />
    </>
  );
}

const styles = StyleSheet.create({});
