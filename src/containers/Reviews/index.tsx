import React from 'react';
import { Text, View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import useReviewsSlice from './slice';

const ReviewsContainer: React.FC<IReviewsContainerProps> = (props) => {
  useReviewsSlice();
  return <></>;
};
export interface IReviewsContainerProps {}
export default ReviewsContainer;
