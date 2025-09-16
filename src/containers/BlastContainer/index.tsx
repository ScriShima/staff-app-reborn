import { View, Text } from 'react-native';
import React from 'react';
import useBlastContainerSlice from './slice';

const BlastContainer: React.FC<IBlastContainerProps> = (props) => {
  useBlastContainerSlice();
  return <></>;
};

export default BlastContainer;
export interface IBlastContainerProps {}

// const BookingDetailsContainer: React.FC<IBookingDetailsContainerProps> = (
//     props,
//   ) => {
//     useBookingDetailsSlice();
//     return <></>;
//   };
//   export interface IBookingDetailsContainerProps {}
//   export default BookingDetailsContainer;
