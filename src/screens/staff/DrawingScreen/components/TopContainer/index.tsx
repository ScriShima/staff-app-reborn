import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import IconComponent from 'components/IconComponent/IconComponent';
import { RoundButton } from 'components/RoundButton';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';

const TopContainer: React.FC<ITopContainerProps> = ({
  handleUndo,
  handleRedo,
  handleClear,
  savePaths,
  pin,
  setPin,
  setShowImagesList,
  sentToCrm,
  crmImg,
  setShowModal,
  disabledEdit,
}) => {
  const styles = makeStyles();
  const theme = useTheme();

  const drawingOptions = [
    {
      title: 'Pin',
      style: styles.pinButton,
      disabledStyle: styles.pinButtonDisabled,
    },
    {
      title: 'Dot',
      style: styles.middleButton,
      disabledStyle: styles.middleButtonDisabled,
    },
    {
      title: 'Free Hand',
      style: styles.middleButton,
      disabledStyle: styles.middleButtonDisabled,
    },
    {
      title: 'Text',
      style: styles.textButton,
      disabledStyle: styles.textButtonDisabled,
    },
  ];
  return (
    <View style={styles.topContainer}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingBottom: theme.space.xs,
        }}>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity
            onPress={handleUndo}
            style={{ paddingHorizontal: theme.space.xs }}>
            <IconComponent
              iconSet="FontAwesome5"
              name={'undo-alt'}
              size={25}
              color={theme.colors.primary}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleRedo}
            style={{
              paddingHorizontal: theme.space.xs,
              marginRight: theme.space.xs,
            }}>
            <IconComponent
              iconSet="FontAwesome5"
              name={'redo-alt'}
              size={25}
              color={theme.colors.primary}
            />
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: 'row' }}>
          {drawingOptions.map((option, index) => (
            <RoundButton
              key={index}
              saveButton={pin === option.title}
              title={option.title}
              style={pin === option.title ? option.style : option.disabledStyle}
              onPress={() => setPin(option.title)}
            />
          ))}
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <RoundButton
          disabled={disabledEdit}
          saveButton
          title={'Clear'}
          style={styles.saveButton}
          onPress={handleClear}
        />
        <RoundButton
          disabled={disabledEdit}
          saveButton
          title={'Save'}
          style={styles.saveButton}
          onPress={savePaths}
        />
        <RoundButton
          disabled={crmImg === true || disabledEdit ? true : false}
          saveButton
          title={'Sent to CRM'}
          style={styles.saveButton}
          onPress={sentToCrm}
        />
        <TouchableOpacity
          onPress={() => setShowModal(true)}
          style={{ paddingHorizontal: theme.space.s }}>
          <IconComponent
            iconSet="FontAwesome5"
            name={'info'}
            size={25}
            color={theme.colors.primary}
          />
        </TouchableOpacity>
        <RoundButton
          disabled={disabledEdit}
          saveButton
          title={'Change Image'}
          style={styles.saveButton}
          onPress={() => setShowImagesList(true)}
        />
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    paddingVertical: 5,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.space.xs,
    marginHorizontal: theme.space.s,
  },
  pinButtonDisabled: {
    backgroundColor: theme.colors.background,
    padding: theme.space.xs,
    borderColor: theme.colors.primary,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  pinButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.space.xs,
    borderColor: theme.colors.primary,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  textButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.space.xs,
    borderColor: theme.colors.primary,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  textButtonDisabled: {
    backgroundColor: theme.colors.background,
    padding: theme.space.xs,
    borderColor: theme.colors.primary,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  middleButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.space.xs,
    borderColor: theme.colors.primary,
    borderRadius: 0,
    color: 'white',
  },
  middleButtonDisabled: {
    backgroundColor: theme.colors.background,
    padding: theme.space.xs,
    borderColor: theme.colors.primary,
    borderRadius: 0,
  },
}));

export interface ITopContainerProps {
  handleUndo: () => void;
  handleRedo: () => void;
  handleClear: () => void;
  savePaths: () => void;
  pin: string | null;
  setPin: (value: any) => void;
  setShowImagesList: (value: boolean) => void;
  crmImg: boolean;
  sentToCrm: () => void;
  setShowModal: (value: boolean) => void;
  disabledEdit: boolean;
}

export default TopContainer;
