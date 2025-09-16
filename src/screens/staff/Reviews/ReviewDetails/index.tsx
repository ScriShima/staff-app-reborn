import React, { useEffect } from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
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
import ReviewBlock from '../ReviewBlock';
import useReviewsSlice from 'containers/Reviews/slice';
import { selectStaffList } from 'containers/StaffList/slice/selectors';
import StarBlock from 'components/StarBlock';
import { useNavigation } from '@react-navigation/native';
import { Reviews } from 'containers/Reviews/slice/types';
import ReviewDetailBlock from './ReviewDetailBlock';
import IconComponent from 'components/IconComponent/IconComponent';
import { translate } from 'i18n';
import messages from '../messages';
import RNFetchBlob from 'rn-fetch-blob';
import Share from 'react-native-share';
import Clipboard from '@react-native-clipboard/clipboard';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import CustomText from 'components/CustomText';
import Separator from 'components/Separator';

const ReviewsDetailsScreen: React.FC<IReviewsDetailsScreenProps> = ({
  route,
}) => {
  useReviewsSlice();
  const theme = useTheme();
  const staff = useSelector(selectStaffList);

  const { review } = route.params;

  const totalRating =
    review.ratings.reduce((acc, rating) => {
      acc += Number(rating.field_value);
      return acc;
    }, 0) / review.ratings.length;

  async function shareLink() {
    const { config, fs } = RNFetchBlob;
    let PictureDir = fs.dirs.PictureDir;
    let options = {
      fileCache: true,
    };

    let imagePath: string | null = null;
    let base64Image: string | undefined = undefined;
    console.log(review.generated_review);

    if (review.generated_review?.ob_image_url)
      await config(options)
        .fetch(
          'GET',
          'https://appointments.clinicsoftware.com/' +
            review.generated_review?.ob_image_url,
        )
        .then((res) => {
          console.log(res);
          //Showing alert after successful downloading
          imagePath = res.path();
          return res.readFile('base64');
        })
        .then((base64Data) => {
          // here's base64 encoded image
          base64Image = 'data:image/jpeg;base64,' + base64Data;
          // remove the file from storage
          return fs.unlink(imagePath || '');
        });
    console.log(base64Image);
    const optionsShare = {
      url: base64Image,

      message: !!review.generated_review
        ? `${review.generated_review.text}${
            review.generated_review.location_url &&
            `\nhttps://z.clinicsoftware.com/en/${review.generated_review.location_url}`
          }`
        : `${review.title}\n${translate(
            messages.reviewText.scope,
            messages.reviewText.options,
          )}\nTotal rating - ${totalRating}\n${review.ratings
            .map((item) => `${item.field_value} - ${item.field_name}`)
            .join('\n')}`,
    };

    Share.open(optionsShare);
  }

  return (
    <>
      <ReviewBlock
        disabled
        title={review.title}
        imageSize={20}
        employeeName={staff.find((el) => el.id === review.staff)?.full_name}
        date={review.date}
        clientName={`${review.client_name || ''} ${
          review.client_surname || ''
        }`}
        reviewText={review.comment}
        rating={totalRating}
      />
      <View style={{ marginBottom: theme.space.s }}>
        <Separator></Separator>
      </View>
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginHorizontal: theme.space.l,
        }}
        onPress={shareLink}>
        <CustomText style={{ fontSize: theme.fontSizes.large }}>
          Share review
        </CustomText>
        <View style={{ flexDirection: 'row' }}>
          <IconComponent
            name="twitter"
            iconSet="AntDesign"
            color="#3DA1DB"
            size={30}
          />
          <IconComponent
            name="facebook-square"
            iconSet="AntDesign"
            color="#394C86"
            size={30}
          />
          <IconComponent
            name="instagram"
            iconSet="AntDesign"
            color="#C84298"
            size={30}
          />
        </View>
      </TouchableOpacity>
      <View style={{ marginTop: theme.space.s }}>
        <Separator></Separator>
      </View>
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginHorizontal: theme.space.l,
          marginVertical: theme.space.s,
        }}
        onPress={() => {
          Clipboard.setString(
            !!review.generated_review
              ? `${review.generated_review.text}${
                  review.generated_review.location_url &&
                  `\nhttps://z.clinicsoftware.com/en/${review.generated_review.location_url}`
                }`
              : `${review.title}\n${translate(
                  messages.reviewText.scope,
                  messages.reviewText.options,
                )}\nTotal rating - ${totalRating}\n${review.ratings
                  .map((item) => `${item.field_value} - ${item.field_name}`)
                  .join('\n')}`,
          );

          Toast.show({
            text1: 'CustomText copied to Clipboard!',
            visibilityTime: 2000,
          });
        }}>
        <CustomText style={{ fontSize: theme.fontSizes.large }}>
          Copy review share text
        </CustomText>
      </TouchableOpacity>

      <FlatList
        style={{ backgroundColor: theme.colors.backgroundDarker }}
        data={review.ratings}
        renderItem={({ item }) => (
          <ReviewDetailBlock
            name={item.field_name}
            value={Number(item.field_value)}
          />
        )}
      />
    </>
  );
};
export interface IReviewsDetailsScreenProps {
  route: {
    params: {
      review: Reviews;
    };
  };
}
export default ReviewsDetailsScreen;
