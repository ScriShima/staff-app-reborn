import React, { useEffect, useState } from 'react';
import {
  View,
  ActivityIndicator,
  FlatList,
  Text,
  RefreshControl,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { format } from 'date-fns';
import { getNewsFeedAction } from 'containers/NewsFeed/slice/actions';
import {
  selectNewsFeedByFilter,
  selectLoadingByFilter,
  selectError,
  selectErrorByFilter,
  selectNewsFeed,
} from 'containers/NewsFeed/slice/selectors';
import useNewsFeedSlice from 'containers/NewsFeed/slice';
import BaseNewsFeedComponent from 'screens/staff/NewsFeedScreen/components/NewsFeedComponent';
import useTheme from 'hooks/useTheme';
import { FILTERS } from '../../constants';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import { useFocusEffect } from '@react-navigation/native';

const NewsFeedTab: React.FC<INewsFeedTabProps> = ({ route: { name } }) => {
  useNewsFeedSlice();

  const dispatch = useDispatch();
  const theme = useTheme();

  const screenValue =
    FILTERS.find((filter) => filter.name == name)?.value || 'all';
  const newFeed = useSelector(selectNewsFeedByFilter(screenValue));

  const loading = useSelector(selectLoadingByFilter(screenValue));
  const error = useSelector(selectErrorByFilter(screenValue));
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      getNewsFeed(1, true);
    }, []),
  );

  const getNewsFeed = (page: number, firstPageValue: boolean) => {
    const today = new Date();
    const endDate = new Date(today);
    endDate.setMonth(endDate.getMonth() + 1);
    dispatch(
      getNewsFeedAction({
        page: page,
        limit: 10,
        firstPage: firstPageValue,
        start_date: '2021-01-01',
        end_date: format(endDate, 'yyyy-MM-dd'),
        filters:
          screenValue == 'all'
            ? FILTERS.reduce((acc, filter) => {
                return filter.value == 'all' ? acc : acc + ',' + filter.value;
              }, '')
            : screenValue,
        newFeedKey: screenValue,
      }),
    );
  };

  const handleRefresh = () => {
    setRefreshing(true);
    getNewsFeed(1, true);
    setRefreshing(false);
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <ListEmptyComponent
            title="No news"
            description="Currently there is no news :("
          />
        }
        ListFooterComponent={() => (
          <>
            {loading && (
              <ActivityIndicator
                style={{ paddingVertical: 20 }}
                color={theme.colors.primary}
              />
            )}
          </>
        )}
        initialNumToRender={10}
        showsVerticalScrollIndicator={false}
        onEndReached={() => {
          !error && getNewsFeed(newFeed.page, false);
        }}
        onEndReachedThreshold={5}
        ListFooterComponent={() =>
          loading && !error ? (
            <ActivityIndicator size={'large'} color={theme.colors.primary} />
          ) : (
            <></>
          )
        }
        keyExtractor={(item, index) =>
          `${item.type}-${screenValue}-${item.data?.id}-${index}`
        }
        data={newFeed.data}
        renderItem={({ item, index }) => (
          <>
            {/* <Text style={{ color: 'black' }}>{`${item.page} // ${item.type} // ${item.data?.id}`}</Text> */}
            <BaseNewsFeedComponent NewsFeedType={item.type} item={item.data} />
          </>
        )}
      />
    </View>
  );
};
export interface INewsFeedTabProps {
  route: { name: string };
}

export default NewsFeedTab;
