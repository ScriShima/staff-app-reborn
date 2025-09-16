import { SafeAreaView, StyleSheet, View } from 'react-native';
import React from 'react';
import { RoundButton } from 'components/RoundButton';
import useTheme from 'hooks/useTheme';
import { useDispatch, useSelector } from 'react-redux';
import { uploadClientFile } from 'containers/CurrentClient/slice/actions';
import {
  selectClient,
  selectClientFile,
  selectLoading,
} from 'containers/CurrentClient/slice/selectors';
import { launchImageLibrary } from 'react-native-image-picker';
import { ActivityIndicator } from 'react-native-paper';
// import DocumentPicker from 'react-native-document-picker'; // Import the document picker

const DocumentsTab = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const client = useSelector(selectClient);
  const loading = useSelector(selectLoading);
  // const clientFile = useSelector(selectClientFile);

  const handlePress = async () => {
    launchImageLibrary(
      { mediaType: 'photo', includeBase64: true },
      async ({ didCancel, assets }) => {
        if (!didCancel) {
          await dispatch(
            uploadClientFile({
              file: assets[0].base64,
              client_id: client.id,
            }),
          );
        }
      },
    );
  };

  // const handlePress = async () => {
  //   try {
  //     const res = await DocumentPicker.pick({
  //       type: [DocumentPicker.types.allFiles], // You can specify the file types here if needed
  //     });

  //     if (!res.didCancel) {
  //       const file = res[0].uri; // Use the `uri` property of the result to get the file path
  //       console.warn('file send to saga', file);
  //       await dispatch(
  //         uploadClientFile({
  //           file: 'e1xydGYxXGFuc2lcYW5zaWNwZzEyNTJcY29jb2FydGYyNzA5Clxjb2NvYXRleHRzY2FsaW5nMFxjb2NvYXBsYXRmb3JtMHtcZm9udHRibFxmMFxmc3dpc3NcZmNoYXJzZXQwIEhlbHZldGljYS1Cb2xkO30Ke1xjb2xvcnRibDtccmVkMjU1XGdyZWVuMjU1XGJsdWUyNTU7fQp7XCpcZXhwYW5kZWRjb2xvcnRibDs7fQp7XGluZm8Ke1xhdXRob3IgQWxleGFuZHJ1IEh1dHVwYXN1fX1ccGFwZXJ3MTE5MDBccGFwZXJoMTY4NDBcbWFyZ2wxNDQwXG1hcmdyMTQ0MFx2aWV3dzEzNzAwXHZpZXdoMTUxNjBcdmlld2tpbmQxClxkZWZ0YWI3MjAKXHBhcmRcdHg1NjZcdHgxMTMzXHR4MTcwMFx0eDIyNjdcdHgyODM0XHR4MzQwMVx0eDM5NjhcdHg0NTM1XHR4NTEwMlx0eDU2NjlcdHg2MjM2XHR4NjgwM1xwYXJkZWZ0YWI3MjBccmkwXHBhcnRpZ2h0ZW5mYWN0b3IwCgpcZjBcYlxmczI0IFxjZjAgVGVzdCBmaWxlfQ==',
  //           // file: assets[0].base64,
  //           client_id: client.id,
  //         }),
  //       );
  //     }
  //   } catch (error) {
  //     console.log('Error picking file:', error);
  //   }
  // };

  if (loading.uploadClientFile)
    return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <>
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <View style={{ flex: 2.5 }}></View>
        <View style={{ flex: 1 }}>
          <RoundButton
            saveButton
            title="Add Document"
            style={{
              backgroundColor: theme.colors.primary,
              padding: theme.space.s,
              marginHorizontal: theme.space.s,
              marginTop: theme.space.xxs,
              marginBottom: theme.space.m,
            }}
            onPress={handlePress}
          />
        </View>
      </View>
    </>
  );
};

export default DocumentsTab;

const styles = StyleSheet.create({});
