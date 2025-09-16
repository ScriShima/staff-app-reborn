import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Modal from 'react-native-modal';
import Fontisto from 'react-native-vector-icons/Fontisto';
import useTheme from 'hooks/useTheme';
import {
  setStaffIdAction,
  toggleStaffFilterAction,
} from 'containers/StaffList/slice/actions';
import {
  selectSelectedStaffId,
  selectStaffFilterShown,
  selectStaffList,
} from 'containers/StaffList/slice/selectors';
import StaffMemberComponent from '../StaffMember';
import StaffListContainer from 'containers/StaffList';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import JSONTree from 'react-native-json-tree';
import CustomText from 'components/CustomText';
import IconComponent from 'components/IconComponent/IconComponent';
import { setSelectedStaffAction } from 'containers/CurrentBooking/slice/actions';
import { selectStaff } from 'containers/CurrentBooking/slice/selectors';
import useCurrentBookingSlice from 'containers/CurrentBooking/slice';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import useAuthHelperSlice from 'containers/AuthHelper/slice';

const StaffFilterCompnent: React.FC<IStaffFilterCompnentProps> = (props) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyle();
  const selectTestStaff = useSelector(selectStaff);
  const user = useSelector(selectUser);
  useCurrentBookingSlice();
  useAuthHelperSlice();

  /*** */
  const staffFilterShown = useSelector(selectStaffFilterShown);
  const staffList = useSelector(selectStaffList);
  const staffId = useSelector(selectSelectedStaffId);

  useEffect(() => {
    const selectedStaff = staffList.find(
      (staff) => staff.id === user.reference_data.id,
    );
    if (selectedStaff) {
      dispatch(setSelectedStaffAction(selectedStaff));
      dispatch(setStaffIdAction(selectedStaff.id));
    }
  }, []);

  return (
    <>
      <StaffListContainer />
      <Modal
        style={{
          flex: 1,
          margin: 0,
        }}
        isVisible={staffFilterShown}
        useNativeDriver
        animationInTiming={500}
        animationOutTiming={500}
        animationIn="slideInRight"
        animationOut="slideOutRight">
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
          }}>
          <TouchableOpacity
            style={styles.leftPannel}
            onPress={() => {
              dispatch(toggleStaffFilterAction());
            }}></TouchableOpacity>
          <View
            style={[
              styles.container,
              {
                paddingTop: theme.insets.top,
                paddingBottom: theme.insets.bottom,
              },
            ]}>
            <TouchableOpacity
              style={styles.closeIcon}
              onPress={() => {
                dispatch(toggleStaffFilterAction());
              }}>
              <IconComponent iconSet="Fontisto" name="close" size={25} />
            </TouchableOpacity>

            <CustomText
              style={{ fontWeight: 'bold', fontSize: 18, padding: 10 }}>
              Team Members
            </CustomText>
            <FlatList
              data={[
                {
                  id: 'all',
                  avatar: '',
                  full_name: 'All members',
                  selected: staffId == 'all',
                  state: 'active',
                },
              ]
                .concat(staffList)
                .filter((item) => item.state != 'inactive')}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                return (
                  <>
                    <StaffMemberComponent
                      id={item.id}
                      avatar={item.avatar}
                      full_name={item.full_name}
                      onPressStaffMember={() => {
                        console.log(item, 'ITEM');
                        console.log(item.id, 'ID');
                        dispatch(toggleStaffFilterAction());
                        dispatch(setSelectedStaffAction(item));
                        dispatch(setStaffIdAction(item.id));
                      }}
                      selected={item.id == staffId}
                    />
                  </>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </>
  );
};

const makeStyle = makeStyleSheet((theme) => ({
  container: {
    backgroundColor: theme.colors.background,
    flex: 0.8,
    ...theme.defaultShadow,
  },
  leftPannel: { flex: 0.2 },
  closeIcon: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 10,
  },
}));
export interface IStaffFilterCompnentProps {}
export default StaffFilterCompnent;
