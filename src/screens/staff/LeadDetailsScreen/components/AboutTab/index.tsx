import { useNavigation } from '@react-navigation/native';
import { RoundButton } from 'components/RoundButton';
import { selectLead } from 'containers/CurrentLead/slice/selectors';
import useLocationSlice from 'containers/Locations/slice';
import { selectLocations } from 'containers/Locations/slice/selectors';
import useTheme from 'hooks/useTheme';
import { SCREENS } from 'navigators/constants';
import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const AboutTab: React.FC<IActivityTabProps> = () => {
  const location = useSelector(selectLocations);
  const theme = useTheme();
  const styles = makeStyle();
  const lead = useSelector(selectLead);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [currentLocation, setCurrentLocation] = useState();

  useEffect(() => {
    if (location && location.length > 0 && currentLocation === undefined) {
      if (lead?.salon_id) {
        const foundLocation = location.find(
          (location) => location.id === lead?.salon_id,
        );
        setCurrentLocation(foundLocation?.title);
      } else {
        setCurrentLocation(location[0]?.title);
      }
    }
  }, []);

  function renderItem(label: string, value: string) {
    return (
      <View style={styles.itemView}>
        <Text style={styles.Label}>{label}</Text>
        <Text style={styles.mainText}>{value}</Text>
      </View>
    );
  }

  return (
    <>
      <View style={{ paddingBottom: 220 }}>
        <ScrollView>
          {renderItem('Phone', lead?.phone)}
          {renderItem('Email', lead?.email)}
          {renderItem('Birthday', lead?.dob)}
          {renderItem('Post Code', lead?.postcode)}
          {renderItem('Address', lead?.address)}
          {renderItem('Description', lead?.description)}
          {renderItem('Deal location', currentLocation)}
          {renderItem('Deal stage', lead?.lead_status_name)}
          {renderItem('Amount', lead?.amount)}
          {renderItem('Date', lead?.date_added)}
        </ScrollView>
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
          bottom: 140,
        }}>
        <RoundButton
          onPress={() =>
            navigation.navigate(SCREENS.LEAD_EDIT_CONTACT_CARD as never)
          }
          style={{
            width: 300,
            height: 50,
            padding: theme.space.s,
            marginVertical: theme.space.s,
          }}
          title={'Edit'}
          saveButton
        />
      </View>
    </>
  );
};

const makeStyle = makeStyleSheet((theme) => ({
  itemView: {
    borderBottomWidth: 1,
    borderBottomColor: '#d8d8d8',
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  Label: {
    fontSize: 18,
    color: theme.colors.textColor,
    opacity: 0.3,
    fontWeight: '400',
  },
  mainText: { fontSize: 20, color: theme.colors.textColor },
}));

export interface IActivityTabProps {}
export default AboutTab;
