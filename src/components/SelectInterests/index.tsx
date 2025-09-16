import { View, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectLeadInterests } from 'containers/CurrentLead/slice/selectors';
import { FlatList } from 'native-base';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import CustomText from 'components/CustomText';
import useTheme from 'hooks/useTheme';
import { RoundButton } from 'components/RoundButton';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';

const SelectInterestsScreen: React.FC<ISelectInterestsScreenProps> = (
  props,
) => {
  const route = useRoute();
  const newInterests = route?.params?.selectedInterests;
  console.log(newInterests, 'newINTERESTS');
  const interestsList = useSelector(selectLeadInterests);
  const theme = useTheme();
  const [selectedInterestsList, setSelectedInterestsList] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    if (newInterests === undefined || newInterests === null) {
      setSelectedInterestsList([]);
    } else {
      setSelectedInterestsList(newInterests);
    }
  }, []);

  const ItemSeparator = () => {
    return (
      <View
        style={{
          height: 1,
          backgroundColor: 'gray',
        }}
      />
    );
  };

  return (
    <>
      <View style={{ paddingHorizontal: 5 }}>
        {console.log(selectedInterestsList, 'interest')}
        <FlatList
          data={interestsList}
          contentContainerStyle={{ paddingBottom: 100 }}
          ItemSeparatorComponent={ItemSeparator}
          renderItem={({ item, index }) => {
            return (
              <BouncyCheckbox
                key={index}
                size={25}
                disableBuiltInState={true}
                isChecked={selectedInterestsList.includes(item)}
                onPress={(Checked: boolean) => {
                  if (!selectedInterestsList.includes(item)) {
                    setSelectedInterestsList((prevInterests) => [
                      ...prevInterests,
                      item,
                    ]);
                  } else {
                    setSelectedInterestsList((prevInterests) =>
                      prevInterests.filter((interest) => interest !== item),
                    );
                  }
                }}
                textComponent={
                  <CustomText
                    style={{
                      color: theme.colors.textColor,
                      paddingHorizontal: 16,
                      fontSize: 16,
                    }}>
                    {item}
                  </CustomText>
                }
                fillColor={theme.colors.primary}
                style={{ padding: 8 }}
              />
            );
          }}
          keyExtractor={(item) => item?.id}
        />
      </View>
      <View
        style={{
          width: '100%',
          height: 75,
          alignItems: 'center',
          position: 'absolute',
          backgroundColor: theme.colors.background,
          borderTopWidth: 1,
          borderTopColor: '#d8d8d8',
          bottom: 0,
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignSelf: 'center',
        }}>
        <RoundButton
          style={{
            width: 300,
            height: 50,
            padding: theme.space.s,
            marginVertical: theme.space.s,
          }}
          title={'Choose'}
          saveButton
          onPress={() =>
            navigation.navigate(SCREENS.LEAD_EDIT_CONTACT_CARD, {
              selectedInterestsList,
            })
          }
        />
      </View>
    </>
  );
};

export interface ISelectInterestsScreenProps {}
export default SelectInterestsScreen;
