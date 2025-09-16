import {
  SafeAreaView,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React from 'react';
import { BottomSheet } from 'components/BottomSheet';
import CustomText from 'components/CustomText';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import useTheme from 'hooks/useTheme';
import IconComponent from 'components/IconComponent/IconComponent';

const options = [
  'Botulinum Toxin Injections',
  'Filler Injections',
  'Fat Injections',
  'Free Drawings',
  'Hide injection markers',
  'Hide Text',
];
const numbers = [0.25, 0.5, 0.75, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const OptionsModal: React.FC<IPickerQuantityProps> = ({
  modalOption,
  setModalOption,
  choseQuantity,
  filterOptions,
  setFilterOptions,
  paths,
  handleDelete,
}) => {
  const styles = makeStyles();
  const theme = useTheme();

  const handleOptionPress = (option: any) => {
    const updatedOptions = [...filterOptions];
    const index = updatedOptions.indexOf(option);
    if (index > -1) {
      updatedOptions.splice(index, 1);
    } else {
      updatedOptions.push(option);
    }
    setFilterOptions(updatedOptions);
  };

  const handlePress = (item: any) => {
    choseQuantity(item);
    setModalOption(null);
  };

  if (modalOption === 'Quantity') {
    return (
      <SafeAreaView>
        <BottomSheet
          visible={modalOption === 'Quantity'}
          onBackButtonPress={() => {
            setModalOption(null);
          }}
          onBackdropPress={() => {
            setModalOption(null);
          }}>
          <View style={styles.container}>
            <CustomText style={styles.text}>Choose Quantity</CustomText>
            <View style={styles.numbersContainer}>
              {numbers.map((item, index) => (
                <TouchableOpacity key={index} onPress={() => handlePress(item)}>
                  <Text style={styles.number}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </BottomSheet>
      </SafeAreaView>
    );
  }

  if (modalOption === 'Display') {
    return (
      <SafeAreaView>
        <BottomSheet
          visible={modalOption === 'Display'}
          onBackButtonPress={() => {
            setModalOption(null);
          }}
          onBackdropPress={() => {
            setModalOption(null);
          }}>
          <View style={styles.displayContainer}>
            <CustomText style={styles.text}>Display</CustomText>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.optionsContainer}>
                {options.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleOptionPress(option)}>
                    <BouncyCheckbox
                      size={25}
                      isChecked={filterOptions.includes(option)}
                      fillColor={theme.colors.primary}
                      onPress={() => handleOptionPress(option)}
                      style={{ padding: theme.space.xxs }}
                      textComponent={
                        <CustomText style={styles.checkBoxText}>
                          {option}
                        </CustomText>
                      }
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        </BottomSheet>
      </SafeAreaView>
    );
  }
  console.log('paths', paths);
  if (modalOption === 'Eraser') {
    return (
      <SafeAreaView>
        <BottomSheet
          visible={modalOption === 'Eraser'}
          onBackButtonPress={() => {
            setModalOption(null);
          }}
          onBackdropPress={() => {
            setModalOption(null);
          }}>
          <View style={styles.eraserContainer}>
            <CustomText style={styles.text}>Product Used:</CustomText>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.optionsContainer}>
                {paths.map((item, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 10,
                    }}>
                    <View style={[styles.border, { borderColor: item.color }]}>
                      <CustomText style={styles.paths}>
                        {item.drawing_style}
                        {item.text ? ': ' + item.text : null}
                        {item.size > 0 ? ' ' + item.size : ''}
                      </CustomText>
                    </View>
                    <TouchableOpacity
                      onPress={() => handleDelete(index)}
                      style={{ paddingHorizontal: 5 }}>
                      <IconComponent
                        iconSet="AntDesign"
                        name={'delete'}
                        size={25}
                        color={'black'}
                      />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
        </BottomSheet>
      </SafeAreaView>
    );
  }
  return null;
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    alignItems: 'center',
    paddingVertical: theme.space.s,
    height: '20%',
    width: '50%',
    backgroundColor: theme.colors.background,
    alignSelf: 'center',
  },
  displayContainer: {
    alignItems: 'center',
    paddingVertical: theme.space.s,
    height: '35%',
    width: '50%',
    backgroundColor: theme.colors.background,
    alignSelf: 'center',
  },
  eraserContainer: {
    alignItems: 'center',
    paddingVertical: theme.space.s,
    height: '55%',
    width: '50%',
    backgroundColor: theme.colors.background,
    alignSelf: 'center',
  },
  text: {
    fontSize: theme.fontSizes.large,
    color: theme.colors.textColor,
    fontWeight: 'bold',
  },
  paths: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.textColor,
    marginLeft: theme.space.xxs,
  },
  optionsContainer: {
    alignItems: 'flex-start',
  },
  checkBoxText: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.textColor,
    marginLeft: theme.space.s,
  },

  numbersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  number: {
    fontSize: theme.fontSizes.small,
    paddingVertical: theme.space.xs,
    paddingHorizontal: theme.space.s,
    margin: theme.space.s,
    color: theme.colors.textColor,
    borderWidth: 1,
    borderColor: '#808080',
    borderRadius: 5,
  },
  border: {
    borderLeftWidth: 10,
    marginVertical: 5,
  },
}));

export interface IPickerQuantityProps {
  modalOption: string | null;
  setModalOption: (value: any) => void;
  choseQuantity: (value: any) => void;
  filterOptions: string[];
  setFilterOptions: (value: string[]) => void;
  paths: any;
}

export default OptionsModal;
