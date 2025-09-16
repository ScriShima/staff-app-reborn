import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import {
  selectLeadQuotes,
  selectLoading,
} from 'containers/CurrentLead/slice/selectors';
import useTheme from 'hooks/useTheme';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import InfoCard from 'components/InfoCard';
import { RoundButton } from 'components/RoundButton';
import { stat } from 'react-native-fs';

const QuotesTab: React.FC<IQuotesTabProps> = (props) => {
  const quotes = useSelector(selectLeadQuotes);
  const loading = useSelector(selectLoading);
  const theme = useTheme();
  const state = 'Processed';
  console.log(quotes, 'quotes');
  if (loading.leadQuotes) return <ActivityIndicator></ActivityIndicator>;

  const quoteCard = (item: any) => {
    return (
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          paddingHorizontal: 10,
          justifyContent: 'space-between',
          marginTop: 10,
        }}>
        <View style={{ alignItems: 'flex-start', width: '75%' }}>
          <Text
            style={{
              fontSize: 16,
              color:
                item.bill_status === 'Processed'
                  ? theme.colors.text.green
                  : theme.colors.textColor,
              opacity: item.bill_status === 'Processed' ? 1 : 0.4,
              fontWeight: 'bold',
            }}>
            {item.bill_status}
          </Text>
          <Text style={{ fontSize: 14, color: theme.colors.textColor }}>
            By: {item.staff_name}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: theme.colors.textColor,
              fontWeight: 'bold',
            }}>
            Quote: {item.name}
          </Text>
          <Text style={{ fontSize: 14, color: theme.colors.textColor }}>
            Client: {item.client_name}
          </Text>
          <Text style={{ fontSize: 14, color: theme.colors.textColor }}>
            Date: {item.date_added}
          </Text>
        </View>
        <View style={{ justifyContent: 'center' }}>
          <RoundButton
            title="Share"
            saveButton
            style={{ width: 80, height: 40, justifyContent: 'center' }}
          />
        </View>
      </View>
    );
  };
  const ItemSeparator = () => {
    return (
      <View
        style={{
          height: 1,
          backgroundColor: 'gray',
          marginTop: 5,
        }}
      />
    );
  };

  return (
    <FlatList
      contentContainerStyle={{
        marginTop: theme.space.s,
        paddingBottom: 180,
      }}
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={
        <ListEmptyComponent
          title="No Quotes"
          description="Currently there is no quotes connected with this client"
        />
      }
      data={quotes}
      renderItem={({ item }) => {
        return quoteCard(item);
      }}
      style={{
        paddingHorizontal: theme.space.s,
      }}></FlatList>
  );
};

export interface IQuotesTabProps {}
export default QuotesTab;
