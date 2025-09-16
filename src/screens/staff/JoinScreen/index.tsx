import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { Text } from 'react-native-paper';
import NameInput from './NameInput';
import EmailInput from './EmailInput';
import JoinButton from './JoinButton';
import MeetingURL from './MeetingURL';
import CameraToggle from './CameraToggle';
import MicrophoneToggle from './MicrophoneToggle';
import LocalVideo from './LocalVideo';
import Actions from '../../../providers/actions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import React from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { selectUser } from 'containers/AuthHelper/slice/selectors';
import { generateStaffMeetingAction } from 'containers/OnlineMeetings/slice/actions';
import { Modal } from 'react-native';
import StaffList from '../StaffListScreen/StaffList';
import { ActionButton } from 'components/ActionButton';
import useTheme from 'hooks/useTheme';
import { BottomSheet } from 'components/BottomSheet';
import StaffMemberComponent from 'containers/AppointmentsList/components/StaffMember';

function JoinManager() {
  const key = useSelector((state) => state.meeting.key);
  const dispatch = useDispatch();
  const socket = useSelector((state) => state.media.socketId);

  useEffect(() => {
    if (socket) {
      dispatch(Actions.IO.joinRoom(key));
      dispatch(generateStaffMeetingAction({}));
    }
  }, [socket]);

  return null;
}

function JoinUI() {
  const styles = makeStyles();
  const theme = useTheme();
  const key = useSelector((state) => state.meeting.key);
  const name = useSelector((state) => state.user.name);
  const email = useSelector((state) => state.user.email);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any | null>(null);

  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  const user = useSelector(selectUser);

  useEffect(() => {
    if (!name) dispatch({ type: 'user-name', value: user.name });
  }, [name]);

  useEffect(() => {
    if (!email) dispatch({ type: 'user-email', value: user.email });
  }, [email]);

  function chooseStaffForCall(item: any) {
    setSelectedStaff(item);
  }
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      enabled
      keyboardVerticalOffset={64 + insets.top}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContainer}>
        {/* <View style={styles.logoWrapper}>
          <Image source={logo} style={styles.logo} />
        </View> */}
        <View style={styles.titleWrapper}>
          <Text variant="titleSmall" style={styles.text}>
            Meeting ID: {key}
          </Text>
        </View>
        <NameInput />
        <EmailInput />
        <LocalVideo />
        <View style={styles.togglesWrapper}>
          <MicrophoneToggle />
          <CameraToggle />
        </View>
        <JoinButton staffId={selectedStaff?.id} />
        <MeetingURL />
        <ActionButton
          textColor={theme.videoMeetingVars.textPrimary}
          title="Choose staff"
          onPress={() => setIsOpen(true)}></ActionButton>
        {selectedStaff && (
          <View
            style={{
              backgroundColor: theme.colors.background,
              width: '100%',
              borderRadius: theme.space.s,
            }}>
            <StaffMemberComponent
              id={selectedStaff.id}
              avatar={selectedStaff.avatar}
              full_name={selectedStaff.full_name}
              email={selectedStaff.email}
              phone={selectedStaff.phone}
              onPressStaffMember={() => {}}
              selected={false}
            />
          </View>
        )}
        <BottomSheet
          onBackButtonPress={() => {
            setIsOpen(!isOpen);
          }}
          onBackdropPress={() => {
            setIsOpen(!isOpen);
          }}
          visible={isOpen}>
          <View
            style={{
              height: 500,
              borderTopRightRadius: theme.space.s,
              borderTopLeftRadius: theme.space.s,
              backgroundColor: theme.colors.background,
            }}>
            <StaffList
              onPress={(item) => {
                chooseStaffForCall(item);
                setIsOpen(!isOpen);
              }}></StaffList>
          </View>
        </BottomSheet>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function JoinScreen() {
  return (
    <>
      <JoinUI />
      <JoinManager />
    </>
  );
}

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: theme.videoMeetingVars.background,
  },
  scrollView: {
    paddingHorizontal: 24,
    backgroundColor: theme.videoMeetingVars.background,
  },
  scrollContainer: {
    alignItems: 'center',
    backgroundColor: theme.videoMeetingVars.background,
    paddingBottom: 24,
  },
  logo: {
    width: 80,
    height: 80,
    objectFit: 'contain',
  },
  titleWrapper: {
    paddingTop: 16,
  },
  logoWrapper: {
    paddingTop: 24,
  },
  togglesWrapper: {
    flexDirection: 'row',
    width: '100%',
    paddingTop: 16,
    maxWidth: 480,
  },
  text: {
    color: theme.videoMeetingVars.textPrimary,
  },
}));

export default JoinScreen;
