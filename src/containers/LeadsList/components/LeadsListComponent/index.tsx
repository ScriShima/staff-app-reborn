import {
  View,
  Text,
  GestureResponderEvent,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import {
  selectLeadsList,
  selectRefreshing,
} from 'containers/LeadsList/slice/selectors';
import LeadCardComponent from '../LeadCard';
import { getLeadsAction } from 'containers/LeadsList/slice/actions';

const LeadsListComponent: React.FC<ILeadsListComponentProps> = ({
  keyword,
  onLeadPress,
  multipleChoose,
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const leads = useSelector(selectLeadsList);
  const refreshing = useSelector(selectRefreshing);
  const [itemChoosenList, setItemChoosenList] = useState<any[]>([]);

  return (
    <FlatList
      data={leads}
      contentContainerStyle={{ paddingBottom: 300 }}
      renderItem={({ item }) => {
        return (
          <LeadCardComponent
            multipleChoose={multipleChoose}
            chosen={itemChoosenList.includes(item.id)}
            leadAvatar={item.avatar}
            leadName={item.name}
            leadSurname={item.surname}
            leadPhone={item.phone}
            leadEmail={item.email}
            onPress={() => {
              if (multipleChoose)
                if (itemChoosenList.includes(item?.id)) {
                  setItemChoosenList([
                    ...itemChoosenList.filter((el) => el !== item?.id),
                  ]);
                } else {
                  setItemChoosenList([...itemChoosenList, item?.id]);
                }
              onLeadPress && onLeadPress(item);
            }}
          />
        );
      }}
      keyExtractor={(item) => item?.id}
      ListFooterComponent={() => (
        <>
          {refreshing && (
            <ActivityIndicator
              style={{ paddingVertical: 20 }}
              color={theme.colors.primary}
            />
          )}
        </>
      )}
      onEndReached={() => {
        if (keyword === '') {
          dispatch(getLeadsAction({}));
        }
      }}
    />
  );
};

const makeStyles = makeStyleSheet((theme) => ({}));

export interface ILeadsListComponentProps {
  keyword: string;
  onLeadPress: ((event: GestureResponderEvent) => void) | undefined;
  multipleChoose: boolean;
}

export interface ILeadsCardProps {
  id: any;
  avatar: any;
  name: string;
  surname: string;
  phone: string;
}

export default LeadsListComponent;
