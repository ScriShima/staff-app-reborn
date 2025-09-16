import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import useTheme from 'hooks/useTheme';
import { makeStyleSheet } from 'theme/makeStyleSheet';

import useNewClientSlice from './slice/';
import AddClientForm from './components/AddClientForm';
import CustomText from 'components/CustomText';

const NewClient = () => {
  useNewClientSlice();
  const theme = useTheme();
  const styles = makeStyles();

  return (
    <>
      <AddClientForm />
    </>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.space.l,
  },
}));
export default NewClient;
