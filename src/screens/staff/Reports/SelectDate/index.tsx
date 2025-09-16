import React, { Component } from 'react';
import moment from 'moment';
import {
  View,
  FlatList,
  PermissionsAndroid,
  Share,
  SafeAreaView,
  TouchableOpacity,
  Text,
} from 'react-native';
import { RESULTS, PERMISSIONS, check, request } from 'react-native-permissions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from 'react-native-date-picker';
import RNFetchBlob from 'rn-fetch-blob';
import XLSX from 'xlsx';
import { writeFile } from 'react-native-fs';
import { Notifications } from 'react-native-notifications';
import FileViewer from 'react-native-file-viewer';
import Styles from './Styles';
import DATE_PRESETS from './datePresests';
import { Platform } from 'react-native';
import { translate } from 'i18n';
import messages from '../messages';
import { FormattedMessage } from 'components/FormattedMessage';
import Toast from 'react-native-toast-message';
import { ActivityIndicator } from 'react-native';
import { ActionButton } from 'components/ActionButton';
import { request as apiRequest } from 'utils';
import { RoundButton } from 'components/RoundButton';
import { SCREENS } from 'navigators/constants';
import CustomText from 'components/CustomText';
import {
  addDays,
  eachDayOfInterval,
  eachWeekOfInterval,
  format,
  subDays,
} from 'date-fns';
import { acc } from 'react-native-reanimated';
import PagerView from 'react-native-pager-view';
import CalendarStrip from 'react-native-calendar-strip';
import ReactNativeCalendarStrip from 'react-native-calendar-strip';
import useTheme from 'hooks/useTheme';
import SelectDropdown from 'react-native-select-dropdown';
import IconComponent from 'components/IconComponent/IconComponent';
import 'moment/min/moment-with-locales.min';
import { theme } from 'native-base';
import { useSelector } from 'react-redux';

moment.locale('en', {
  week: {
    dow: 1,
  },
});

class SelectDate extends Component {
  state = {
    dates: [],
    selectedDate: undefined,
    selectedDateIndex: undefined,
    mySalonID: 1,
    reminder: undefined,
    dateName: '',
    category: this.props.route.params.category, //this.props.navigation.getParam('category'),
    name: this.props.route.params.name, //this.props.navigation.getParam('name'),
    clientName: '',
    isShowingDatePicker: false,
    isLoading: true,
    path: '',
    selectedPeriod: 'Daily',
    periodOptions: {
      week: {
        name: 'Week',
        options: ['previous week', 'current week', 'next week'],
      },
      month: {
        name: 'Month',
        options: ['previous month', 'current month', 'next month'],
      },
      year: {
        name: 'Year',
        options: ['previous year', 'current year', 'next year'],
      },
    },
    activePeriod: 'week',
    activeOption: 'current week',
  };

  async componentDidMount() {
    console.log(this.props.route.params);
    // DO THIS EVERY TIME SO MAKE SURE THE moment() VALUE ALWAYS RESETS
    const selectedDate = moment();
    const staff_id = await AsyncStorage.getItem('@id');
    const today = new Date();
    this.setState({ selectedDate: today });

    // Get details for current staff
    const staffDetails = await apiRequest.runAction('get_staff_id', {
      staff_id: staff_id,
    });

    const dates = DATE_PRESETS.map((preset) => ({
      ...preset,
      value: moment()
        .minute(selectedDate.minute())
        .hour(selectedDate.hour())
        .subtract(preset.offset, preset.unit),
    }));

    this.setState({
      dates,
      selectedDate,
      selectedDateIndex: 0,
      mySalonID: staffDetails.data.salon, // Here you put my salon id
      dateName: 'Today',
      category: this.props.route.params.category, //this.props.navigation.getParam('category'),
      name: this.props.route.params.name, //this.props.navigation.getParam('name'),
      clientName: this.props.route.params.clientName, // this.props.navigation.getParam('clientName'),
      isLoading: false,
    });

    Notifications.events().registerNotificationOpened(
      (notification, completion) => {
        FileViewer.open(this.state.path)
          .then(() => {})
          .catch((error) => {
            console.error(error);
          });
        completion();
      },
    );
  }

  handleListDatePress = (name, number, date, index) => {
    this.setState({
      dateName: `${number}${name.options.defaultValue}`,
      selectedDate: date,
      selectedDateIndex: index,
    });
  };

  handleCustomDatePress = () =>
    this.setState({ isShowingDatePicker: !this.state.isShowingDatePicker });

  handleCustomDateSelect = (selectedDate) => {
    console.log(selectedDate, 'dslkdslk');
    // MAKE THIS SHORTER
    const newState = {};

    if (moment(selectedDate).isAfter(moment())) {
      Toast.show({
        text1: translate(messages.toastDate.scope, messages.toastDate.options),
        type: 'error',
        visibilityTime: 5000,
      });
      return;
    }

    if (selectedDate) {
      const { dates } = this.state;

      const matchingDateIndex = dates.findIndex((e) =>
        e.value.isSame(selectedDate, 'day'),
      );

      if (matchingDateIndex !== -1) {
        newState.selectedDate = dates[matchingDateIndex].value;
        newState.selectedDateIndex = matchingDateIndex;
      } else {
        newState.selectedDate = moment(selectedDate);
        newState.selectedDateIndex = 'Custom';
      }
    }

    this.setState(newState);
    this.setState({ dateName: 'Custom Date' });
  };

  checkReadPermission = async () => {
    if (Platform.OS === 'android') {
      const readPermissionStatus = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      );
      return readPermissionStatus === PermissionsAndroid.RESULTS.GRANTED;
    } else if (Platform.OS === 'ios') {
      const resRead = await check(PERMISSIONS.IOS.PHOTO_LIBRARY);
      return resRead === RESULTS.GRANTED;
    }
    return false;
  };

  requestReadPermission = async () => {
    const readPermissionGranted = await this.checkReadPermission();
    if (!readPermissionGranted) {
      try {
        if (Platform.OS === 'android') {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
            {
              title: 'Read Storage Permission',
              message: 'This app needs access to your storage to read files.',
              buttonNeutral: 'Ask Me Later',
              buttonNegative: 'Cancel',
              buttonPositive: 'OK',
            },
          );
          return granted === PermissionsAndroid.RESULTS.GRANTED;
        } else if (Platform.OS === 'ios') {
          const resRead = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
          return resRead === RESULTS.GRANTED;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    } else {
      return true; // Already granted
    }
  };

  checkWritePermission = async () => {
    if (Platform.OS === 'android') {
      const writePermissionStatus = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      );
      return writePermissionStatus === PermissionsAndroid.RESULTS.GRANTED;
    } else if (Platform.OS === 'ios') {
      const resWrite = await check(PERMISSIONS.IOS.MEDIA_LIBRARY);
      return resWrite === RESULTS.GRANTED;
    }
    return false;
  };

  requestWritePermission = async () => {
    const writePermissionGranted = await this.checkWritePermission();
    if (!writePermissionGranted) {
      try {
        if (Platform.OS === 'android') {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
            {
              title: 'Write Storage Permission',
              message: 'This app needs access to your storage to write files.',
              buttonNeutral: 'Ask Me Later',
              buttonNegative: 'Cancel',
              buttonPositive: 'OK',
            },
          );
          return granted === PermissionsAndroid.RESULTS.GRANTED;
        } else if (Platform.OS === 'ios') {
          const resWrite = await request(PERMISSIONS.IOS.MEDIA_LIBRARY);
          return resWrite === RESULTS.GRANTED;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    } else {
      return true; // Already granted
    }
  };

  handlePress = async () => {
    console.log('HANDLE PRESS------------------------------------------');
    await this.requestWritePermission();
    await this.requestReadPermission();

    await this.getAPICall();
  };

  getAPICall = async () => {
    const { selectedDate, mySalonID, selectedPeriod, activeOption } =
      this.state;
    console.log(mySalonID, 'MY salonID');
    let response = '';
    const currentDate = moment();
    let startDate = moment(selectedDate).format('YYYY-MM-DD');
    let endDate = '';
    console.log(selectedPeriod, 'SELECTED PERIOD');
    console.log(activeOption, 'ACTIVE OPTION');
    switch (selectedPeriod) {
      case 'Daily': {
        endDate = moment().format('YYYY-MM-DD');
        break;
      }
      case 'Weekly': {
        if (activeOption === 'current week') {
          console.log('TRUE');
          startDate = currentDate.clone().startOf('week').format('YYYY-MM-DD');
          endDate = currentDate.clone().endOf('week').format('YYYY-MM-DD');
        } else if (activeOption === 'previous week') {
          startDate = currentDate
            .clone()
            .subtract(1, 'week')
            .startOf('week')
            .format('YYYY-MM-DD');
          endDate = currentDate
            .clone()
            .subtract(1, 'week')
            .endOf('week')
            .format('YYYY-MM-DD');
        }
        break;
      }
      case 'Monthly': {
        if (activeOption === 'current month') {
          console.log('TRUE');
          startDate = currentDate.clone().startOf('month').format('YYYY-MM-DD');
          endDate = currentDate.clone().endOf('month').format('YYYY-MM-DD');
        } else if (activeOption === 'previous month') {
          startDate = currentDate
            .clone()
            .subtract(1, 'month')
            .startOf('month')
            .format('YYYY-MM-DD');
          endDate = currentDate
            .clone()
            .subtract(1, 'month')
            .endOf('month')
            .format('YYYY-MM-DD');
        }
        break;
      }
      case 'Annually': {
        if (activeOption === 'current year') {
          console.log('TRUE');
          startDate = currentDate.clone().startOf('year').format('YYYY-MM-DD');
          endDate = currentDate.clone().endOf('year').format('YYYY-MM-DD');
        } else if (activeOption === 'previous year') {
          startDate = currentDate
            .clone()
            .subtract(1, 'year')
            .startOf('year')
            .format('YYYY-MM-DD');
          endDate = currentDate
            .clone()
            .subtract(1, 'year')
            .endOf('year')
            .format('YYYY-MM-DD');
        }
        break;
      }
    }
    console.log(selectedPeriod, 'SELECTED PETIOD');
    console.log(startDate, 'STARTDATE');
    console.log(endDate, 'ENDDATE');

    switch (this.state.category) {
      case 1:
        response = await apiRequest.runAction(
          'get_staff_report_ClientServicesActivities',
          {
            client_id: this.props.route.params.client_id, //this.props.navigation.getParam('client_id'),
            salon_id: 1,
            start_date: startDate,
            end_date: endDate,
          },
        );
        break;
      case 2:
        response = await apiRequest.runAction(
          'get_staff_report_getEmployeeProductSales',
          {
            salon_id: 1,
            start_date: startDate,
            end_date: endDate,
          },
        );
        break;
      // case 3:
      //   response = await apiRequest.runAction('get_staff_report_getAPICalls', {
      //     date1: moment(selectedDate).format('YYYY-MM-DD HH:mm:ss'),
      //     date2: moment().format('YYYY-MM-DD HH:mm:ss'),
      //   });
      //   break;
      case 4:
        response = await apiRequest.runAction(
          'get_staff_report_ClientsHowToFindUs',
          {
            salon_id: 1,
            start_date: startDate,
            end_date: endDate,
            limit1: 0,
            limit2: 300,
          },
        );
        break;
      case 5:
        response = await apiRequest.runAction(
          'get_staff_report_getSalonSales',
          {
            salon_id: 1,
            start_date: startDate,
            end_date: endDate,
          },
        );
        break;
      default:
        Toast.show({
          text1: translate(
            messages.toastNotFound.scope,
            messages.toastNotFound.options,
          ),

          type: 'error',
          visibilityTime: 5000,
        });
    }
    // console.log(response, 'RESPONSE--------------------------------');
    const data = response?.data.data;
    // console.log(data, 'DATA');
    if (data?.length <= 0) {
      Toast.show({
        text1: translate(
          messages.toastEmpty.scope,
          messages.toastEmpty.options,
        ),
        type: 'error',
        visibilityTime: 5000,
      });
      return;
    }

    try {
      await this.createXLSX(data);
    } catch (error) {
      console.log(error, 'ERROR 1');
      console.error({ error });
    }
  };

  createXLSX = async (response: any) => {
    const { clientName, name, dateName } = this.state;
    const data = [];

    if (Array.isArray(response)) {
      for (let i = 0; i < response.length; i++) {
        data.push(response[i]);
      }
    } else {
      data.push(response);
    }

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, name);

    const wbout = XLSX.write(wb, { type: 'binary', bookType: 'xls' });
    let dirs = RNFetchBlob.fs.dirs;
    const reportName =
      (clientName ? clientName : name) + ' - ' + dateName + '.xls';

    const RNFS = require('react-native-fs');
    console.log(RNFS.LibraryDirectoryPath, 'RNFS PATH');
    const path =
      (Platform.OS === 'android'
        ? dirs.DownloadDir
        : RNFS.DocumentDirectoryPath) +
      '/' +
      reportName;

    console.log(path, 'FULL PATH');

    await writeFile(path, wbout, 'ascii')
      .then(async (_r) => {
        this.setState({ path: path });

        Toast.show({
          text1: translate(
            messages.toastSaved.scope,
            messages.toastSaved.options,
          ),
          text2: path,
          type: 'success',
          visibilityTime: 5000,
        });
        FileViewer.open(path)
          .then(() => {
            // success
            console.log('aaaa');
          })
          .catch((error) => {
            console.error(error, 'bbbb');
          });
      })
      .catch((e) => {
        console.error({ e });
        Toast.show({
          text1: translate(
            messages.toastNoAcess.scope,
            messages.toastNoAcess.options,
          ),
          text2: path,
          type: 'error',
          visibilityTime: 5000,
        });
      });
  };

  handleSelectedDate = (date) => {
    this.setState({ selectedDate: date });
  };

  handleNextOption = () => {
    const { periodOptions, activePeriod, activeOption } = this.state;
    const options = periodOptions[activePeriod].options;
    if (options) {
      const activeOptionIndex = options.indexOf(activeOption);
      if (activeOptionIndex < options.length - 1) {
        this.setState({ activeOption: options[activeOptionIndex + 1] });
      }
    }
  };
  handlePreviousOption = () => {
    const { periodOptions, activePeriod, activeOption } = this.state;
    const options = periodOptions[activePeriod].options;
    if (options) {
      const activeOptionIndex = options.indexOf(activeOption);
      if (activeOptionIndex > 0) {
        this.setState({ activeOption: options[activeOptionIndex - 1] });
      }
    }
  };

  render() {
    const {
      selectedPeriod,
      dates,
      selectedDate,
      selectedDateIndex,
      isShowingDatePicker,
      isLoading,
    } = this.state;

    const period = ['Daily', 'Weekly', 'Monthly', 'Annually'];
    return (
      <View
        style={{
          paddingHorizontal: 16,
          flex: 1,
          justifyContent: 'space-between',
        }}>
        <SafeAreaView>
          {isLoading ? (
            <View style={{ marginTop: '40%', justifyContent: 'center' }}>
              <ActivityIndicator />
              <CustomText style={{ textAlign: 'center', marginTop: '5%' }}>
                Downloading data from the server
              </CustomText>
            </View>
          ) : (
            <>
              <View
                style={{
                  width: '99%',
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <SelectDropdown
                  data={period}
                  buttonStyle={{ backgroundColor: 'transparent' }}
                  buttonTextStyle={[, { fontSize: 16 }]}
                  onSelect={(selectedItem, index) => {
                    this.setState({ selectedPeriod: selectedItem });
                    switch (selectedItem) {
                      case 'Weekly':
                        this.setState({ activePeriod: 'week' });
                        this.setState({ activeOption: 'current week' });
                        break;
                      case 'Monthly':
                        this.setState({ activePeriod: 'month' });
                        this.setState({ activeOption: 'current month' });
                        break;
                      case 'Annually':
                        this.setState({ activePeriod: 'year' });
                        this.setState({ activeOption: 'current year' });
                        break;
                    }
                  }}
                  dropdownIconPosition="right"
                  renderDropdownIcon={(isOpened) => {
                    return (
                      <IconComponent
                        name={isOpened ? 'chevron-up' : 'chevron-down'}
                        iconSet="MaterialCommunityIcons"
                        size={20}></IconComponent>
                    );
                  }}
                  defaultValueByIndex={0}
                  buttonTextAfterSelection={(selectedItem, index) => {
                    return selectedPeriod;
                  }}
                  rowTextForSelection={(item, index) => {
                    // text represented for each item in dropdown
                    // if data array is an array of objects then return item.property to represent item in dropdown
                    return item;
                  }}
                />
                {this.state.selectedPeriod === 'Daily' ? (
                  <ReactNativeCalendarStrip
                    scrollable
                    showMonth={false}
                    selectedDate={this.state.selectedDate}
                    onDateSelected={this.handleSelectedDate}
                    daySelectionAnimation={{
                      type: 'border',
                      duration: 200,
                      borderWidth: 1,
                      borderHighlightColor: 'black',
                    }}
                    style={{
                      height: 55,
                      paddingBottom: 10,
                      width: '100%',
                    }}
                    dateNameStyle={{
                      fontSize: 11,
                      fontWeight: '600',
                      color: 'gray',
                    }}
                    dateNumberStyle={{
                      color: 'black',
                    }}
                    highlightDateNameStyle={{
                      color: '#0275ce',
                      fontSize: 11,
                      fontWeight: '600',
                    }}
                    highlightDateNumberStyle={{
                      color: '#0275ce',
                      fontSize: 11,
                      fontWeight: '600',
                    }}
                  />
                ) : (
                  <View
                    style={{
                      width: '100%',
                      height: 55,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}>
                    <TouchableOpacity onPress={this.handlePreviousOption}>
                      <IconComponent
                        name="chevron-left"
                        iconSet="MaterialCommunityIcons"
                        size={30}></IconComponent>
                    </TouchableOpacity>
                    <Text style={{ fontSize: 20, color: 'black' }}>
                      {this.state.activeOption}
                    </Text>
                    <TouchableOpacity onPress={this.handleNextOption}>
                      <IconComponent
                        name="chevron-right"
                        iconSet="MaterialCommunityIcons"
                        size={30}></IconComponent>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
              <SafeAreaView>
                <FlatList
                  data={dates}
                  keyExtractor={(item) =>
                    JSON.stringify(item.name) + item.offset
                  }
                  renderItem={({ item, index }) => (
                    <TouchableOpacity
                      key={`${index}`}
                      selected={index === selectedDateIndex}
                      style={{
                        paddingBottom: 9,
                        paddingTop: 9,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}
                      onPress={() => {
                        this.setState({ selectedPeriod: 'Daily' });
                        this.handleListDatePress(
                          item.name,
                          item.number,
                          item.value,
                          index,
                        );
                      }}>
                      <View style={{ flexDirection: 'row' }}>
                        <CustomText>{item.number}</CustomText>
                        <FormattedMessage {...item.name} />
                      </View>
                      <CustomText style={Styles.itemRightText}>
                        {item.value.format('ddd, DD MMM YYYY')}
                      </CustomText>
                    </TouchableOpacity>
                  )}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                  onPress={this.handleCustomDatePress}>
                  <CustomText>
                    {translate(
                      messages.CustomDate.scope,
                      messages.CustomDate.options,
                    )}
                  </CustomText>
                  <CustomText style={Styles.itemRightText}>
                    {selectedDate
                      ? selectedDate?.format('ddd, D MMMM YYYY')
                      : moment().format('ddd, D MMMM YYYY')}
                  </CustomText>
                </TouchableOpacity>
              </SafeAreaView>
            </>
          )}
          {console.log(
            new Date(Date.parse(this.state?.selectedDate)),
            new Date(),
          )}
          {isShowingDatePicker && (
            <DateTimePicker
              date={
                new Date(Date.parse(this.state?.selectedDate)) || new Date()
              }
              maximumDate={new Date()}
              mode="date"
              onDateChange={(date) => this.handleCustomDateSelect(date)}
            />
          )}
        </SafeAreaView>
        {!isLoading && (
          <RoundButton
            saveButton
            style={{ marginBottom: 30, height: 50, justifyContent: 'center' }}
            title={translate(messages.export.scope, messages.export.options)}
            onPress={this.handlePress}
          />
        )}
      </View>
    );
  }
}

export default SelectDate;
function alert(message: any) {
  throw new Error('Function not implemented.');
}
