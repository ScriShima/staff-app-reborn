import React, { useEffect, useMemo } from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import ProductsListContainer from 'containers/ProductsList';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectLoading,
  selectReviews,
} from 'containers/Reviews/slice/selectors';
import { getReviewsAction } from 'containers/Reviews/slice/actions';
import { FlatList } from 'react-native';
import { ListEmptyComponent } from 'components/LIstEmptyComponent';
import useTheme from 'hooks/useTheme';
import ReviewsContainer from 'containers/Reviews';
import ReviewBlock from './ReviewBlock';
import useReviewsSlice from 'containers/Reviews/slice';
import { selectStaffList } from 'containers/StaffList/slice/selectors';
import StarBlock from 'components/StarBlock';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { getStaffAction } from 'containers/StaffList/slice/actions';
import useStaffListSlice from 'containers/StaffList/slice';
import CustomText from 'components/CustomText';
import Separator from 'components/Separator';

const ReviewsScreen: React.FC<IReviewsScreenProps> = (props) => {
  useReviewsSlice();
  useStaffListSlice();
  const navigation = useNavigation();
  const reviews = useSelector(selectReviews);
  const loading = useSelector(selectLoading);
  const staff = useSelector(selectStaffList);
  const dispatch = useDispatch();
  const theme = useTheme();

  useEffect(() => {
    dispatch(getReviewsAction());
    if (!staff.length) dispatch(getStaffAction({}));
  }, []);

  !!loading && <ActivityIndicator></ActivityIndicator>;

  // calculates total review score by reducing the main array and sup arrays of ratign inside that one

  const totalReviewScore = useMemo(
    () =>
      reviews.reduce((acc, rating) => {
        acc +=
          rating.ratings.reduce((accItem, ratingItem) => {
            accItem += Number(ratingItem.field_value);
            return accItem;
          }, 0) / rating.ratings.length;

        return acc;
      }, 0) / reviews.length,
    [reviews],
  )
    .toFixed(2)
    .slice(0, 3);

  const reviewsDateMapped = useMemo(() => {
    return reviews.map((item) => {
      if (!item.date) return item;

      return { ...item, date: new Date(Date.parse(item.date)) };
    });
  }, [reviews]);

  if (!reviews.length) return <ActivityIndicator></ActivityIndicator>;
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginHorizontal: theme.space.xxl,
        }}>
        <CustomText style={{ fontSize: 56, color: '#EDBA10' }}>
          {totalReviewScore}
        </CustomText>

        <View
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: theme.space.s,
          }}>
          <StarBlock
            imageSize={25}
            rating={Number(totalReviewScore)}
            noNumber={true}
          />

          <CustomText style={{ marginTop: theme.space.xs }}>
            Based on {reviews.length} reviews
          </CustomText>
        </View>
      </View>
      <View
        style={{
          marginTop: theme.space.s,
        }}>
        <Separator></Separator>
      </View>
      <FlatList
        ListEmptyComponent={
          <ListEmptyComponent
            title="No Reviews"
            description="Currently there is no reviews :("
          />
        }
        contentContainerStyle={{
          paddingBottom: theme.space.xxxxl,
        }}
        data={reviewsDateMapped}
        renderItem={({ item }) => {
          console.log(
            item.staff,
            staff.find((el) => el.id === item.staff),
          );
          return (
            <ReviewBlock
              title={item.title}
              imageSize={15}
              onPress={() =>
                navigation.navigate(SCREENS.REVIEW_DETAIL, { review: item })
              }
              employeeName={staff.find((el) => el.id === item.staff)?.full_name}
              date={item.date}
              clientName={`${item.client_name || ''} ${
                item.client_surname || ''
              }`}
              reviewText={item.comment}
              rating={
                item.ratings.reduce((acc, rating) => {
                  acc += Number(rating.field_value);
                  return acc;
                }, 0) / item.ratings.length
              }
            />
          );
        }}
      />
    </>
  );
};
export interface IReviewsScreenProps {}
export default ReviewsScreen;
