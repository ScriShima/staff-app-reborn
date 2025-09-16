import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  FlatList,
  PermissionsAndroid,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import moment from 'moment';
import { writeFile } from 'react-native-fs';
import ViewShot from 'react-native-view-shot';
import ActionSheet from 'react-native-actionsheet';
import RNFetchBlob from 'rn-fetch-blob';
import { Notifications } from 'react-native-notifications';
import FileViewer from 'react-native-file-viewer';
import useTheme from 'hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { request } from 'utils';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { RoundButton } from 'components/RoundButton';
import { useDispatch, useSelector } from 'react-redux';
import { selectCurrency } from 'containers/CurrencyHelper/slice/selectors';
import CustomText from 'components/CustomText';
import { Platform } from 'react-native';
import Separator from 'components/Separator';
import { getClientBillsAction } from 'containers/CurrentClient/slice/actions';
import { selectClientBills } from 'containers/CurrentClient/slice/selectors';
import useCurrentClientSlice from 'containers/CurrentClient/slice';
let sheet = require('react-native-actionsheet');
const RNFS = require('react-native-fs');

const ActionSheetStyle = {
  buttonBox: {
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  cancelButtonBox: {
    height: 60,
    marginTop: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
};

export const SaleInvoice = ({
  route,
}: {
  route: { params: { invoice: any; client_id: string } };
}) => {
  useCurrentClientSlice();
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { invoice, client_id } = route.params || {};
  const [client, setClient] = useState();
  const [path, setPath] = useState('');
  const [business, setBusiness] = useState();
  const [load, setLoad] = useState(true);
  const currency = useSelector(selectCurrency);
  let myDate = moment().format('DD-MM-YYYY');
  const viewShot = useRef(null);
  const bills = useSelector(selectClientBills);
  const [billsCount, setBillsCount] = useState('');
  console.log(invoice, 'INVOICE');
  console.log(bills?.length, 'BILLS LENGHTS');
  console.log(
    bills,
    'JUST BILLS --------------------------------------------------',
  );
  useEffect(() => {
    if (bills?.length > 0) {
      const formattedLenght = String(bills.length).padStart(6, '0');
      setBillsCount(`00-${formattedLenght}`);
    } else {
      setBillsCount('00-000000');
    }
  }, [bills]);

  useEffect(() => {
    dispatch(getClientBillsAction({ id: client_id }));
  }, []);

  Notifications.events().registerNotificationOpened(
    (notification, completion) => {
      if (path?.slice(-10) === `${moment().format('HH mm')}.jpeg`) {
        FileViewer.open(path)
          .then(() => {
            // success
          })
          .catch((error) => {
            console.error(error);
          });
        completion();
      }
    },
  );

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      console.log('a');
      const { data: getClientres } = await request.runAction('get_client', {
        id: client_id,
      });
      setClient(getClientres.data);

      const { data: getBusiness } = await request.runAction(
        'get_staff_business_details',
        {},
      );
      setBusiness(getBusiness.data[0]);

      setLoad(false);
    } catch (e) {
      console.error(e);
    }
  };

  const requestReadPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        {
          title: 'Read External Storage',
          message: 'Allow Reading on Storage',
          buttonNeutral: 'Later',
          buttonNegative: 'No',
          buttonPositive: 'OK',
        },
      );
    } catch (err) {
      console.warn(err);
    }
  };

  const requestWritePermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Write External Storage',
          message: 'Allow Writing on Storage',
          buttonNeutral: 'Later',
          buttonNegative: 'No',
          buttonPositive: 'OK',
        },
      );
    } catch (err) {
      console.warn(err);
    }
  };

  const handlePopup = async (index) => {
    switch (index) {
      case 0:
        viewShot.current.capture().then((uri) => {
          saveImage(uri);
        });
        break;
      default:
        break;
    }
  };

  const saveImage = async (uri) => {
    await requestReadPermission();
    await requestWritePermission();
    console.log('aaaa');
    let base;
    let reportName = `invoice ${moment().format('D MMMM, HH mm')}.jpeg`;

    base = await RNFS.readFile(uri, 'base64');

    let dirs = RNFetchBlob.fs.dirs;
    let fDirPath = Platform.select({
      ios: dirs.DocumentDir,
      android: dirs.DownloadDir,
    });

    const path =
      fDirPath +
      '/' +
      reportName +
      new Date().getTime() * Math.random() +
      '.jpg';
    setPath(path);

    let fileFs;

    try {
      if (Platform.OS === 'ios') {
        // fileFs = await createFile(path, base, 'base64');
        fileFs = await writeFile(path, base, 'base64');
      } else {
        fileFs = await writeFile(path, base, 'base64');
      }
    } catch (e) {
      console.log('Failed to write file to disk', e);
      return;
    }

    console.log(fileFs);

    Toast.show({
      text1: 'Invoice Saved!',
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
  };

  const showActionSheet = () => {
    sheet.show();
  };

  const handleClose = () => {
    navigation.navigate(SCREENS.NEWS_FEED, {});
  };

  // const onCapture = uri => {
  //   setUri(uri)
  // }

  if (load)
    return (
      <ActivityIndicator
        size={'large'}
        style={{ padding: theme.space.l }}></ActivityIndicator>
    );

  return (
    <>
      <View
        style={{
          paddingHorizontal: theme.space.m,
          paddingTop: 20,
          paddingBottom: 70,
        }}>
        <ScrollView
          style={{
            minHeight: '100%',
            paddingBottom: theme.space.xs,
          }}>
          <ViewShot ref={viewShot}>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-between',
                borderBottomWidth: 2,
                borderBottomColor: 'black',
                paddingVertical: 10,
                paddingHorizontal: 10,
              }}>
              <CustomText
                style={{
                  fontSize: theme.fontSizes.h1.lg,
                  color: theme.colors.textColor,
                  fontWeight: '400',
                  opacity: 0.5,
                }}>
                {business.company_name}
              </CustomText>
              <CustomText
                style={{
                  fontSize: theme.fontSizes.h1.lg,
                  color: theme.colors.textColor,
                  fontWeight: '400',
                  opacity: 0.5,
                }}>
                INVOICE
              </CustomText>
            </View>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View
                style={{
                  width: '45%',
                  flexDirection: 'row',
                  paddingHorizontal: 10,
                  paddingTop: 5,
                  justifyContent: 'space-between',
                }}>
                <CustomText
                  style={{ fontWeight: 'bold', color: theme.colors.textColor }}>
                  INVOICE #
                </CustomText>
                <CustomText
                  style={{ fontWeight: 'bold', color: theme.colors.textColor }}>
                  {billsCount}
                </CustomText>
              </View>
              <View
                style={{
                  alignItems: 'flex-end',
                  width: '40%',
                  paddingHorizontal: 10,
                  paddingTop: 5,
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                }}>
                <CustomText
                  style={{ fontWeight: 'bold', color: theme.colors.textColor }}>
                  DATE
                </CustomText>
                <CustomText
                  style={{ fontWeight: 'bold', color: theme.colors.textColor }}>
                  {myDate}
                </CustomText>
              </View>
            </View>
            <View
              style={{
                width: '100%',
                marginTop: 30,
                flexDirection: 'row',
                paddingHorizontal: 18,
              }}>
              <View style={{ width: '50%' }}>
                <CustomText
                  style={{
                    fontSize: theme.fontSizes.h3.sm,
                    color: theme.colors.textColor,
                  }}>
                  MAILING INFO
                </CustomText>
              </View>
              <View style={{ width: '50%', paddingHorizontal: 18 }}>
                <CustomText
                  style={{
                    fontSize: theme.fontSizes.h3.sm,
                    color: theme.colors.textColor,
                  }}>
                  BILL TO
                </CustomText>
              </View>
            </View>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-around',
              }}>
              <View
                style={{
                  width: '50%',
                  height: 140,
                  paddingHorizontal: 10,
                  marginTop: 10,
                  justifyContent: 'space-around',
                }}>
                <CustomText style={{ marginBottom: 5 }}>
                  {business.first_name} {business.last_name}
                </CustomText>
                <CustomText style={{ marginBottom: 5 }}>
                  {business.address}
                </CustomText>
                <CustomText style={{ marginBottom: 5 }}>
                  {business.phone}
                </CustomText>
                <CustomText>{business.email}</CustomText>
              </View>
              <View
                style={{
                  height: 140,
                  marginTop: 10,
                  borderRightWidth: 1,
                  borderRightColor: 'black',
                }}></View>
              <View
                style={{
                  width: '50%',
                  height: 140,
                  justifyContent: 'space-around',
                  paddingHorizontal: 10,
                  marginTop: 10,
                }}>
                <CustomText style={{ marginBottom: 5 }}>
                  {client.name}
                </CustomText>
                <CustomText style={{ marginBottom: 5 }}>
                  {client.address}
                </CustomText>
                <CustomText style={{ marginBottom: 5 }}>
                  {client.phone}
                </CustomText>
                <CustomText>{client.email}</CustomText>
              </View>
            </View>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 30,
                borderBottomColor: 'black',
                borderBottomWidth: 2,
                paddingVertical: 10,
                paddingHorizontal: 8,
              }}>
              <CustomText style={{ fontWeight: 'bold' }}>
                DESCRIPTION
              </CustomText>
              <CustomText style={{ fontWeight: 'bold' }}>AMOUNT</CustomText>
            </View>
            <FlatList
              style={{ marginTop: 10 }}
              data={invoice.items}
              keyExtractor={(item) => item.id}
              renderItem={({ item, index }) => {
                const isLastItem = index === invoice.items.length - 1;
                return (
                  <View
                    style={[
                      styles.textWithPrice,
                      {
                        width: '100%',
                        paddingLeft: theme.space.xs,
                        borderBottomColor: isLastItem ? 'transparent' : 'black',
                        borderBottomWidth: isLastItem ? 0 : 1,
                        marginBottom: 10,
                      },
                    ]}>
                    <View
                      style={{
                        alignItems: 'flex-start',
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        width: 250,
                      }}>
                      <CustomText style={[styles.listText]}>
                        {item.title} x {item.quantity}
                      </CustomText>
                    </View>
                    <CustomText style={{ marginEnd: 10, alignSelf: 'center' }}>
                      {currency?.prefix} {item.amount_total}
                    </CustomText>
                  </View>
                );
              }}
            />
            <View
              style={{
                width: '100%',
                borderBottomColor: 'black',
                borderBottomWidth: 2,
              }}></View>
            <View
              style={{
                width: '100%',
                marginTop: 30,
                paddingHorizontal: 8,
              }}>
              <View
                style={{
                  alignSelf: 'flex-end',
                  flexDirection: 'row',
                  width: '50%',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                }}>
                <CustomText style={{ fontWeight: 'bold' }}>SUBTOTAL</CustomText>
                <CustomText>
                  {currency?.prefix}
                  {invoice.amount}
                </CustomText>
              </View>
              <View
                style={{
                  alignSelf: 'flex-end',
                  flexDirection: 'row',
                  width: '50%',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                  borderBottomColor: 'black',
                  borderBottomWidth: 2,
                }}>
                <CustomText style={{ fontWeight: 'bold' }}>TAX</CustomText>
                <CustomText>
                  {currency?.prefix}
                  {invoice.amount_tax || 0}
                </CustomText>
              </View>
              <View
                style={{
                  alignSelf: 'flex-end',
                  flexDirection: 'row',
                  width: '50%',
                  justifyContent: 'space-between',
                  marginBottom: 20,
                }}>
                <CustomText style={{ fontWeight: 'bold' }}>TOTAL</CustomText>
                <CustomText>
                  {currency?.prefix}
                  {invoice.amount_total}
                </CustomText>
              </View>
            </View>
          </ViewShot>
        </ScrollView>
        <ActionSheet
          ref={(o) => (sheet = o)}
          options={['Download', 'Close']}
          cancelButtonIndex={3}
          destructiveButtonIndex={2}
          onPress={(index) => {
            handlePopup(index);
          }}
          styles={ActionSheetStyle}
        />
      </View>
      <View
        style={{
          width: '100%',
          height: 70,
          position: 'absolute',
          bottom: 0,
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingBottom: 10,
          paddingHorizontal: 15,
          backgroundColor: theme.colors.background,
        }}>
        <RoundButton
          saveButton
          title="Download"
          style={{
            width: 150,
            borderRadius: 4,
            backgroundColor: theme.colors.primary,
            justifyContent: 'center',
            padding: theme.space.xs,
          }}
          onPress={() =>
            viewShot.current.capture().then((uri) => {
              saveImage(uri);
            })
          }></RoundButton>
        <RoundButton
          saveButton
          title="Close"
          style={{
            width: 150,
            borderRadius: 4,
            backgroundColor: theme.colors.primary,
            justifyContent: 'center',
            padding: theme.space.xs,
          }}
          onPress={() => handleClose()}></RoundButton>
      </View>
    </>
    // <View style={{ paddingHorizontal: theme.space.xs }}>
    //   <ScrollView style={{ minHeight: '100%', paddingBottom: theme.space.xs }}>
    //     <ViewShot ref={viewShot}>
    //       <View
    //         style={{
    //           width: '100%',
    //           padding: theme.space.xs,
    //           borderWidth: 0.5,
    //           borderColor: 'lightgray',
    //           marginTop: 20,
    //           backgroundColor: theme.colors.background,
    //         }}>
    //         <View style={{ width: '100%', marginBottom: theme.space.l }}>
    //           <Image
    //             source={require('assets/tick-complete.png')}
    //             style={styles.tickCompleteImage}
    //             resizeMode={'cover'}
    //           />
    //           <CustomText style={styles.text}>Completed</CustomText>
    //           <CustomText style={styles.textDesc}>
    //             Payment of {currency?.prefix}
    //             {invoice.amount_total} paid on {myDate} for {client?.name}{' '}
    //             {client?.surname}
    //           </CustomText>
    //         </View>
    //         <CustomText
    //           style={{
    //             fontSize: theme.fontSizes.h3.md,
    //             textAlign: 'center',
    //           }}>
    //           {business?.company_name}
    //         </CustomText>
    //         <CustomText
    //           style={{
    //             fontSize: theme.fontSizes.large,
    //             textAlign: 'center',
    //           }}>
    //           Invoice by {business?.first_name} {business?.last_name}
    //         </CustomText>

    //         <View style={{ marginVertical: theme.space.s }}>
    //           <CustomText>{business?.address}</CustomText>
    //           <CustomText>{business?.email}</CustomText>
    //           <CustomText>{business?.phone}</CustomText>
    //           <CustomText>{business?.website}</CustomText>
    //           <CustomText>{myDate}</CustomText>
    //           <CustomText>{invoice.items?.length} items</CustomText>
    //         </View>

    //         <View style={{ marginVertical: 10 }}>
    //           <View style={styles.textWithPrice}>
    //             <CustomText style={{ fontSize: theme.fontSizes.large }}>
    //               Client
    //             </CustomText>
    //             <CustomText style={{ fontSize: theme.fontSizes.large }}>
    //               {client?.name} {client?.surname}
    //             </CustomText>
    //           </View>
    //         </View>

    //         <FlatList
    //           data={invoice.items}
    //           keyExtractor={(item) => item.id}
    //           renderItem={({ item, index }) => {
    //             return (
    //               <View
    //                 style={[
    //                   styles.textWithPrice,
    //                   {
    //                     width: '100%',
    //                     paddingLeft: theme.space.xs,
    //                   },
    //                 ]}>
    //                 <View
    //                   style={{
    //                     alignItems: 'flex-start',
    //                   }}>
    //                   <CustomText style={[styles.listText]}>
    //                     {item.title} x {item.quantity}
    //                   </CustomText>
    //                   {/* <CustomText style={styles.listText}>
    //                       {item.type.replace(/^\w/, (c) => c.toUpperCase())}
    //                     </CustomText> */}
    //                 </View>

    //                 <CustomText>
    //                   {currency?.prefix} {item.amount_total}
    //                 </CustomText>
    //               </View>
    //             );
    //           }}
    //         />
    //         <View style={{ marginVertical: theme.space.s }}>
    //           <Separator></Separator>
    //         </View>
    //         <View>
    //           <View style={styles.textWithPrice}>
    //             <CustomText style={{ fontSize: theme.fontSizes.large }}>
    //               Total
    //             </CustomText>
    //             <CustomText style={{ fontSize: theme.fontSizes.large }}>
    //               {currency?.prefix} {invoice.amount_total}
    //             </CustomText>
    //           </View>
    //         </View>
    //       </View>

    //       <View style={{ height: 30 }} />
    //     </ViewShot>

    //     <View
    //       style={{
    //         flexDirection: 'row',
    //         justifyContent: 'space-between',
    //         marginBottom: 10,
    //         marginHorizontal: 15,
    //       }}>
    //       <RoundButton
    //         saveButton
    //         title="Download"
    //         style={{
    //           width: 150,
    //           borderRadius: 4,
    //           backgroundColor: theme.colors.primary,
    //           justifyContent: 'center',
    //           padding: theme.space.xs,
    //         }}
    //         onPress={() =>
    //           viewShot.current.capture().then((uri) => {
    //             saveImage(uri);
    //           })
    //         }></RoundButton>
    //       <RoundButton
    //         saveButton
    //         title="Close"
    //         style={{
    //           width: 150,
    //           borderRadius: 4,
    //           backgroundColor: theme.colors.primary,
    //           justifyContent: 'center',
    //           padding: theme.space.xs,
    //         }}
    //         onPress={() => handleClose()}></RoundButton>
    //     </View>
    //   </ScrollView>

    //   <ActionSheet
    //     ref={(o) => (sheet = o)}
    //     options={['Download', 'Close']}
    //     cancelButtonIndex={3}
    //     destructiveButtonIndex={2}
    //     onPress={(index) => {
    //       handlePopup(index);
    //     }}
    //     styles={ActionSheetStyle}
    //   />
    // </View>
  );
};

const styles = StyleSheet.create({
  paymentSuccessfulPopup: {
    alignItems: 'center',
    width: '100%',
  },
  tickCompleteImage: {
    marginVertical: 20,
    width: 120,
    height: 120,
    alignSelf: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
    marginTop: 5,
  },
  textDesc: {
    flexWrap: 'wrap',
    textAlign: 'center',
  },
  text2: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 5,
    marginTop: 5,
  },
  textDesc2: {
    textAlign: 'center',
  },
  text3: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 5,
    marginTop: 5,
  },
  listText: {
    alignSelf: 'flex-start',
  },
  textWithPrice: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default SaleInvoice;
