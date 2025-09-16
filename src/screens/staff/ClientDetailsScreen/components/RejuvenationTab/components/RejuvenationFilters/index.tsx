import { View, TextInput } from 'react-native';
import React, { useState } from 'react';
import { RoundButton } from 'components/RoundButton';
import { makeStyleSheet } from 'theme/makeStyleSheet';

const filterList = [
  'All',
  'Lips',
  'Face (45°)',
  'Face',
  'Face (5)',
  'Document',
  'Breast',
  'Body',
  'Breasts (5)',
];

const RejuvenationFilters: React.FC<IRejuvenationFiltersProps> = ({
  handleNewProcedure,
  selectedFilter,
  setSelectedFilter,
  searchKeyword,
  setSearchKeyword,
}) => {
  const styles = makeStyles();

  const handleSearch = (text) => {
    setSearchKeyword(text);
    // Perform the search logic based on the entered keywords
    // You can filter your data or trigger any other search-related actions here
  };

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row' }}>
        {filterList.map((item, index) => {
          let selected = selectedFilter == item;
          return (
            <RoundButton
              key={index}
              saveButton={selected}
              title={item}
              style={selected ? styles.button : styles.buttonDisabled}
              onPress={() => setSelectedFilter(item)}
            />
          );
        })}
      </View>
      <TextInput
        style={styles.textInput}
        placeholder="Search procedure"
        onChangeText={handleSearch}
        value={searchKeyword}
      />
      <RoundButton
        saveButton
        title={'New Procedure'}
        style={styles.button}
        onPress={() => handleNewProcedure()}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    paddingHorizontal: theme.space.xs,
    paddingBottom: theme.space.xs,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.space.xs,
    paddingVertical: theme.space.xxs,
    borderColor: theme.colors.primary,
    borderRadius: 0,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.space.xs,
    paddingVertical: theme.space.xxs,
    borderColor: theme.colors.primary,
    borderRadius: 0,
  },
  textInput: {
    borderBottomWidth: 1,
    paddingVertical: 0,
    paddingHorizontal: theme.space.m,
    color: theme.colors.text,
  },
}));

export interface IRejuvenationFiltersProps {
  handleNewProcedure: () => void;
  selectedFilter: any;
  setSelectedFilter: (value: any) => void;
}

export default RejuvenationFilters;
