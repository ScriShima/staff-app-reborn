import { View, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import FastImage from 'react-native-fast-image';
import { SCREENS } from 'navigators/constants';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import ImagesList from './components/ImagesList';
import RejuvenationFilters from './components/RejuvenationFilters';
import RejuvenationInfo from './components/RejuvenationInfo';
import ProductUsed from './components/ProductsUsed';
import { useDispatch, useSelector } from 'react-redux';
import { selectClient } from 'containers/CurrentClient/slice/selectors';
import useRejuvenationSlice from 'containers/Rejuvenation/slice';
import {
  selectRejuvenationImages,
  selectLoading,
} from 'containers/Rejuvenation/slice/selectors';
import { getRejuvenationProcedureStart } from 'containers/Rejuvenation/slice/reducer';
import moment from 'moment';
import { deleteRejuvenationStart } from 'containers/Rejuvenation/slice/reducer';
import useTheme from 'hooks/useTheme';
import { getRejuvenationProductsStart } from 'containers/Rejuvenation/slice/reducer';
import { selectRejuvenationProducts } from 'containers/Rejuvenation/slice/selectors';

const RejuvenatinonTab: React.FC<IRejuvenatinonTabProps> = () => {
  useRejuvenationSlice();
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [data, setData] = useState(null);
  const styles = makeStyles();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [showImagesList, setShowImagesList] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState(null);

  const client = useSelector(selectClient);
  const rejuvenationImages = useSelector(selectRejuvenationImages);
  const loadingRejuvenation = useSelector(selectLoading);
  const products = useSelector(selectRejuvenationProducts);
  const [searchKeyword, setSearchKeyword] = useState('');

  const [loadingAsync, setLoadingAsync] = useState(true);
  const [combinedData, setCombinedData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const loadPaths = async () => {
    console.log('load paths');
    try {
      setLoadingAsync(true);
      const storedData = await AsyncStorage.getItem('rejuvenations');
      if (storedData !== null) {
        const parsedData = await JSON.parse(storedData);

        const clientItems = await parsedData?.[client.id]?.items;
        let _combinedData;
        if (clientItems) {
          _combinedData = await [...clientItems, ...rejuvenationImages];
          _combinedData.sort((a, b) =>
            moment(b.date_added, 'YYYY-MM-DD HH:mm:ss').diff(
              moment(a.date_added, 'YYYY-MM-DD HH:mm:ss'),
            ),
          );
        } else {
          _combinedData = await [...rejuvenationImages];
        }
        // console.log('rejuvenationImages', rejuvenationImages);
        setData(parsedData);
        setCombinedData(_combinedData);
        setLoadingAsync(false);
      } else {
        let _combinedData = await [...rejuvenationImages];
        setLoadingAsync(false);
        setCombinedData(_combinedData);
      }
    } catch (error) {
      setLoadingAsync(false);
      console.error('Failed to load rejuvenations from AsyncStorage:', error);
    }
  };

  // useFocusEffect(
  //   React.useCallback(() => {
  //     loadPaths();
  //   }, [rejuvenationImages, count,loadingRejuvenation]),
  // );

  useFocusEffect(
    React.useCallback(() => {
      if (!loadingRejuvenation) {
        loadPaths();
      }
    }, [loadingRejuvenation]),
  );

  const handlePressView = (item) => {
    navigation.navigate(SCREENS.REJUVENATION_EDIT as never, {
      data: item,
    });
  };
  useEffect(() => {
    if (backgroundImage) {
      navigation.navigate(SCREENS.REJUVENATION_EDIT as never, {
        data: backgroundImage,
      });
      setBackgroundImage(null);
    }
  }, [backgroundImage]);

  const handleNewProcedure = () => {
    setShowImagesList(true);
  };

  const handleDelete = async (item) => {
    try {
      const index = data[client.id].items.findIndex(
        (el) => el.key === item.key,
      );
      let _updatedData = { ...data };
      _updatedData[client.id].items = _updatedData[client.id].items
        .slice(0, index)
        .concat(_updatedData[client.id].items.slice(index + 1));
      await AsyncStorage.setItem('rejuvenations', JSON.stringify(_updatedData));
      const updatedCombinedData = combinedData.filter(
        (dataItem) => dataItem.key !== item.key,
      );
      setCombinedData(updatedCombinedData);
    } catch (error) {
      console.error('Failed to delete item from AsyncStorage:', error);
    }
  };

  const handleDeleteCrm = async (item: any) => {
    await dispatch(deleteRejuvenationStart({ id: item.id }));

    const updatedCombinedData = await combinedData.filter(
      (dataItem) => dataItem.id !== item.id,
    );
    console.log('updatedCombined', updatedCombinedData.length);
    await setCombinedData(updatedCombinedData);
  };

  const compare = (item) => {
    navigation.navigate(SCREENS.COMPARE as never, {
      source: item,
      // data: data[client.id],
      data: combinedData,
    });
  };
  const filterDataBySelectedFilter = (item) => {
    const { procedure_type } = item;
    switch (selectedFilter) {
      case 'Lips':
        return procedure_type === 'lips';
      case 'Face (45°)':
        return procedure_type === 'face3';
      case 'Face':
        return procedure_type === 'face';
      case 'Face (5)':
        return procedure_type === 'face2';
      case 'Document':
        return procedure_type === 'document';
      case 'Breast':
        return procedure_type === 'breasts';
      case 'Body':
        return procedure_type === 'body';
      case 'Breasts (5)':
        return procedure_type === 'breasts2';
      default:
        return true;
    }
  };

  useEffect(() => {
    if (rejuvenationImages.length < 1) {
      dispatch(getRejuvenationProcedureStart({ page: 1 }));
    }
    dispatch(getRejuvenationProductsStart());
  }, [rejuvenationImages]);

  const loadMoreData = () => {
    if (!loadingRejuvenation && !loadingAsync) {
      const nextPage = currentPage + 1;
      dispatch(getRejuvenationProcedureStart({ page: nextPage }));
      setCurrentPage(nextPage);
    }
  };
  const filteredData = (combinedData || []).filter(
    (item) =>
      filterDataBySelectedFilter(item) &&
      item.name.toLowerCase().includes(searchKeyword.toLowerCase()),
  );
  return (
    <View style={{ marginBottom: 40 }}>
      <RejuvenationFilters
        setSearchKeyword={setSearchKeyword}
        searchKeyword={searchKeyword}
        handleNewProcedure={handleNewProcedure}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
      />

      {loadingAsync ? (
        <ActivityIndicator size="large" color={theme.colors.primary} />
      ) : (
        <FlatList
          data={filteredData}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            return (
              <View style={styles.imgContainer}>
                <FastImage
                  style={{
                    height: 420,
                  }}
                  source={{
                    uri: item.preview_img || item.imgSource.uri,
                  }}
                  resizeMode={FastImage.resizeMode.contain}>
                  <RejuvenationInfo
                    client={client}
                    item={item}
                    handlePressView={handlePressView}
                    handleDelete={handleDelete}
                    compare={compare}
                    crm={item.preview_img}
                    handleDeleteCrm={handleDeleteCrm}
                  />
                </FastImage>
                <ProductUsed item={item} products={products} />
              </View>
            );
          }}
          keyExtractor={(item, index) => index.toString()}
          onEndReached={loadMoreData}
          onEndReachedThreshold={0.5}
        />
      )}
      <ImagesList
        showImageList={showImagesList}
        setShowImagesList={setShowImagesList}
        setBackgroundImage={setBackgroundImage}
      />
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  imgContainer: {
    margin: theme.space.xs,
    borderWidth: 2,
    borderColor: '#cccccc',
  },
}));

export interface IRejuvenatinonTabProps {}

export default RejuvenatinonTab;
