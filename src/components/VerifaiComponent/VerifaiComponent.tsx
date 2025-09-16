// import { Core } from '@/react-native-sdk';

import useTheme from 'hooks/useTheme';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import SNSMobileSDK from '@sumsub/react-native-mobilesdk-module';
import { ActionButton } from 'components/ActionButton';
import { translate } from 'i18n';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  selectLoading,
  selectSumSubToken,
  selectUser,
} from 'containers/AuthHelper/slice/selectors';
import {
  getSumSubTokenAction,
  updateVerificationStatusAction,
} from 'containers/AuthHelper/slice/actions';
import { RoundButton } from 'components/RoundButton';
import { Toast } from 'react-native-toast-message/lib/src/Toast';

const VerifaiComponent: React.FC<IVerifaiComponentProps> = ({}) => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const sumsubToken = useSelector(selectSumSubToken) as string;
  const loading = useSelector(selectLoading) as boolean;

  const user: { id: string } = useSelector(selectUser);
  // const [verifyAvailable, setVerifyAvailable] = useState(false);

  let snsMobileSDK: any;

  function getSumSubToken() {
    dispatch(getSumSubTokenAction({ id: user.id }));
  }

  // useEffect(() => {
  //   async function go() {
  //     const verifyAvailableStorage = await AsyncStorage.getItem(
  //       'verifyAvailable',
  //     );
  // if (!!verifyAvailableStorage) setVerifyAvailable(true);
  //   }

  //   go();
  // }, []);

  async function buildSDK() {
    // From your backend get an access token for the applicant to be verified.
    // The token must be generated with `levelName` and `userId`,
    // where `levelName` is the name of a level configured in your dashboard.
    //
    // The sdk will work in the production or in the sandbox environment
    // depend on which one the `accessToken` has been generated on.
    //

    const sumsubTokenCall = await SNSMobileSDK.init(sumsubToken, () => {
      // this is a token expiration handler, will be called if the provided token is invalid or got expired
      // call your backend to fetch a new access token (this is just an example)

      // return a fresh token from here
      getSumSubToken();
      return sumsubToken;
    });
    console.log(sumsubTokenCall.accessToken, sumsubToken, 'sumsubTokenCall');

    if (!sumsubTokenCall.accessToken)
      return Toast.show({
        text1: 'No sumsub token',
        type: 'error',
      });

    snsMobileSDK = sumsubTokenCall
      .withHandlers({
        onActionResult: (result: any) => {
          console.log('onActionResult: ' + JSON.stringify(result));

          // you must return a `Promise` that in turn should be resolved with
          // either `cancel` to force the user interface to close, or `continue` to proceed as usual
          return new Promise((resolve) => {
            resolve('continue');
          });
        },
        // Optional callbacks you can use to get notified of the corresponding events
        onStatusChanged: (event: { prevStatus: string; newStatus: string }) => {
          console.log(
            'onStatusChanged: [' +
              event.prevStatus +
              '] => [' +
              event.newStatus +
              ']',
          );
        },
        onLog: (event: { message: string }) => {
          console.log('onLog: [Idensic] ' + event.message);
        },
      })
      .withDebug(true)
      .withLocale('en') // Optional, for cases when you need to override the system locale
      .build();
  }

  useEffect(() => {
    getSumSubToken();
  }, []);

  useEffect(() => {
    async function start() {
      await buildSDK();
      // launchSNSMobileSDK();
    }
    if (sumsubToken) {
      start();
    }
  }, [sumsubToken]);

  let launchSNSMobileSDK = () => {
    console.log(snsMobileSDK);
    if (!snsMobileSDK) return buildSDK();
    snsMobileSDK
      .launch()
      .then((result: any) => {
        if (result.status === 'Approved') {
          // do something

          dispatch(
            updateVerificationStatusAction({
              client_id: user.id || '',
              verified: true,
            }),
          );
        } else {
          // show try again menu
        }
      })
      .catch((err: any) => {
        // show try again menu

        console.log('SumSub SDK Error: ' + JSON.stringify(err), err);
      });
  };

  return (
    <>
      <FormattedMessage
        style={[
          {
            textAlign: 'center',
            paddingHorizontal: theme.space.s,
            marginVertical: theme.space.m,
            fontWeight: '600',
          },
        ]}
        {...messages.readyToVerify}></FormattedMessage>
      <RoundButton
        saveButton
        style={{
          marginHorizontal: theme.space.m,
          paddingVertical: theme.space.s,
          backgroundColor: loading
            ? theme.colors.backgroundDarker
            : theme.colors.primary,
        }}
        loading={!!loading}
        onPress={launchSNSMobileSDK}
        title={translate(
          messages.startVerification.scope,
          messages.startVerification.options,
        )}
      />
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {},
}));
export interface IVerifaiComponentProps {}
export default VerifaiComponent;
