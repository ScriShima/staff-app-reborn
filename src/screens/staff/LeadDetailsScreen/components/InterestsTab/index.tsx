import { View, Text } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { getLeadInterestsAction } from 'containers/CurrentLead/slice/actions';

import { ScrollView } from 'native-base';
import {
  selectLead,
  selectLeadInterests,
} from 'containers/CurrentLead/slice/selectors';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import CustomText from 'components/CustomText';
import useTheme from 'hooks/useTheme';
import { iteratorSymbol } from 'immer/dist/internal';

const InterestsTab: React.FC<IInterestsTabProps> = (props) => {
  const lead = useSelector(selectLead);
  const customFields = lead?.custom_fields;
  const treatmentInterest =
    customFields && customFields['Treatment Interest']
      ? customFields['Treatment Interest'].split(', ')
      : [];

  // const fieldValues = leadInterests?.map((values) => values.field_values);
  // const titles = fieldValues[0].split(',').map((item) => item.trim());
  const theme = useTheme();
  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ marginBottom: 20 }}>
        {treatmentInterest[0]?.split(',').map((title, index) => (
          <BouncyCheckbox
            key={index}
            size={25}
            isChecked={true}
            onPress={(isChecked: boolean) => {}}
            textComponent={
              <CustomText
                style={{
                  color: theme.colors.textColor,
                  paddingHorizontal: 16,
                  fontSize: 16,
                }}>
                {title}
              </CustomText>
            }
            fillColor={theme.colors.primary}
            style={{ padding: 8 }}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export interface IInterestsTabProps {}
export default InterestsTab;
