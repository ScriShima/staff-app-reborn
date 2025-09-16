import React from 'react';
import useCurrentLeadSlice from './slice';

const CurrentLeadContainer: React.FC<ICurrentLeadContainerProps> = (props) => {
  useCurrentLeadSlice();
  return <></>;
};

export default CurrentLeadContainer;
export interface ICurrentLeadContainerProps {}
