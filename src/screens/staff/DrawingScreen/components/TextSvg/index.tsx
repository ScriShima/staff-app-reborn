import {
  SafeAreaView,
  View,
  TextInput,
  Alert,
  TouchableOpacity,
} from 'react-native';
import React, { useRef, useEffect, useState } from 'react';
import { BottomSheet } from 'components/BottomSheet';
import CustomText from 'components/CustomText';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { RoundButton } from 'components/RoundButton';
import useTheme from 'hooks/useTheme';
import WheelColorPicker from 'react-native-wheel-color-picker';

const colors = [
  '#000000',
  '#0000FF',
  '#008000',
  '#FF0000',
  '#FFFF00',
  '#FF69B4',
];

const TextSvg: React.FC<ITextSvgProps> = ({
  visible,
  setEditText,
  paths,
  selectedNumber,
  setPaths,
}) => {
  const styles = makeStyles();
  const theme = useTheme();
  const textRef = useRef<TextInput>(null);
  const [inputValue, setInputValue] = useState('');
  const [colorPick, setColorPick] = useState('#000000');

  const wheelRef = useRef(null);

  useEffect(() => {
    if (visible && textRef.current) {
      textRef.current.focus();
      const selectedText =
        paths[selectedNumber]?.text !== 'Enter text here'
          ? paths[selectedNumber]?.text
          : '';
      setInputValue(selectedText);
    }
    setTimeout(() => {
      setColorPick(
        paths && paths[selectedNumber] && paths[selectedNumber].color
          ? paths[selectedNumber].color
          : '#000000',
      );
    }, 400);
  }, [visible]);

  const handleTextChange = (text: string) => {
    setInputValue(text);
  };

  const saveText = () => {
    const updatedPaths = [...paths];
    updatedPaths[selectedNumber].text = inputValue;
    updatedPaths[selectedNumber].color = colorPick;
    setPaths(updatedPaths);
  };

  const handleSave = () => {
    if (inputValue.length > 0) {
      saveText();
      setEditText(false);
      setInputValue('');
    } else {
      Alert.alert('Enter a text');
    }
  };
  const handleColorChange = (color) => {
    setColorPick(color);
  };
  return (
    <SafeAreaView>
      <BottomSheet
        visible={visible}
        onBackButtonPress={() => {
          setEditText(false);
        }}
        onBackdropPress={() => {
          setEditText(false);
        }}>
        <View style={styles.container}>
          <CustomText style={styles.text}>Edit Text</CustomText>
          <TextInput
            ref={textRef}
            style={[styles.input, { color: colorPick }]}
            onChangeText={handleTextChange}
            value={inputValue}
            placeholder="Enter text here"
          />
          <View style={{ width: 200, height: 200 }}>
            <WheelColorPicker
              ref={wheelRef}
              onColorChange={handleColorChange}
              color={'#00000'}
              style={styles.colorPicker}
              sliderSize={30}
            />
          </View>

          <View style={styles.buttonsContainer}>
            <RoundButton
              saveButton
              title="Save"
              style={styles.saveButton}
              onPress={handleSave}></RoundButton>
            <RoundButton
              style={styles.cancelButton}
              title="Cancel"
              onPress={() => setEditText(false)}></RoundButton>
          </View>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    alignItems: 'center',
    paddingVertical: theme.space.s,
    height: '100%',
    width: '50%',
    backgroundColor: theme.colors.background,
    alignSelf: 'center',
  },
  text: {
    fontSize: theme.fontSizes.large,
    color: theme.colors.textColor,
    fontWeight: 'bold',
    margin: theme.space.s,
  },
  input: {
    padding: theme.space.s,
    borderWidth: 1,
    borderColor: theme.colors.secondary,
    fontSize: theme.fontSizes.small,
    letterSpacing: 0.3,
    // color: theme.colors.textColor,
    borderRadius: 5,
    width: '80%',
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.space.xs,
    marginHorizontal: theme.space.s,
  },
  cancelButton: {
    padding: theme.space.xs,
    marginHorizontal: theme.space.s,
  },
  buttonsContainer: {
    flexDirection: 'row',
    padding: theme.space.s,
    marginTop: 100,
  },
  colorPicker: {
    width: 200,
    height: 200,
  },
}));

export interface ITextSvgProps {
  visible: boolean;
  setEditText: (value: boolean) => void;
  paths: any;
  selectedNumber: number | null;
  setPaths: () => void;
}

export default TextSvg;
