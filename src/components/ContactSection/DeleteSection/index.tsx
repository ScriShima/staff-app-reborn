import { SafeAreaView, Text, View } from 'react-native';
import React from 'react';
import { BottomSheet } from 'components/BottomSheet';
import { RoundButton } from 'components/RoundButton';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const DeleteSection: React.FC<IDeleteSection> = ({
  viewDelete,
  setViewDelete,
  handleDelete,
}) => {
  const styles = makeStyles();
  const theme = useTheme();
  const handleDeleteConfirmation = async () => {
    await handleDelete();
    setViewDelete(false);
  };
  return (
    <BottomSheet
      visible={viewDelete}
      onBackButtonPress={() => {
        setViewDelete(false);
      }}
      onBackdropPress={() => {
        setViewDelete(false);
      }}>
      <SafeAreaView
        style={{
          backgroundColor: theme.colors.background,
          flex: 1,
          padding: 20,
          width: '100%',
          alignSelf: 'center',
        }}>
        <View
          style={{
            alignSelf: 'center',
            height: '100%',
          }}>
          <Text
            style={{
              fontSize: theme.fontSizes.medium,
              color: theme.colors.textColor,
              textAlign: 'center',
            }}>
            Are you sure you want to delete it?
          </Text>

          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'space-around',
              paddingVertical: theme.space.s,
            }}>
            <RoundButton
              style={styles.cancelButton}
              containerStyle={{ width: '50%' }}
              title={'No'}
              onPress={() => setViewDelete(false)}
            />

            <RoundButton
              containerStyle={{ width: '50%' }}
              saveButton
              style={styles.saveButton}
              title={'Yes'}
              onPress={handleDeleteConfirmation}
            />
          </View>
        </View>
      </SafeAreaView>
    </BottomSheet>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  saveButton: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
  cancelButton: {
    borderColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
}));

type IDeleteSection = {
  viewDelete: boolean;
  setViewDelete: (value: boolean) => void;
  handleDelete: () => void;
};

export default DeleteSection;
