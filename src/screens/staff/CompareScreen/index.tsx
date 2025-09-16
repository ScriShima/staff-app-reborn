import { View, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import FastImage from 'react-native-fast-image';
import SelectDropdown from 'react-native-select-dropdown';
import { RoundButton } from 'components/RoundButton';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import ImageEditor from '@react-native-community/image-editor';

const CompareScreen: React.FC<ICompareScreenProps> = ({ route }) => {
  const styles = makeStyles();
  const [selectedFilter, setSelectedFilter] = useState(0);
  const { source, data } = route.params;
  const [imgSource, setImageSource] = useState(null);
  const [imgSource2, setImageSource2] = useState(null);
  const [croppedData, setCroppedData] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedProduct2, setSelectedProduct2] = useState('');
  const handleDropdownChange = (selectedItem) => {
    let src = selectedItem.splitImages[selectedFilter].uri;

    setImageSource(src);
  };
  const handleDropdownChange2 = (selectedItem) => {
    let src = selectedItem.splitImages[selectedFilter].uri;

    setImageSource2(src);
  };
  const filteredData = data.filter(
    (item) => item.procedure_type === source.procedure_type,
  );
  let changeElements = [];
  if (source.preview_img) {
    const getChangeElements = () => {
      const leftPicture = source.left_picture ? 'Left' : null;
      const left45Picture = source.left45_picture ? 'Left45' : null;
      const frontPicture = source.front_picture ? 'Front' : null;
      const backPicture = source.back_picture ? 'Back' : null;
      const right45Picture = source.right45_picture ? 'Right45' : null;
      const rightPicture = source.right_picture ? 'Right' : null;

      return [
        leftPicture,
        left45Picture,
        frontPicture,
        backPicture,
        right45Picture,
        rightPicture,
      ].filter((image) => image !== null);
    };
    changeElements = getChangeElements();
  } else {
    changeElements = source.imgSource.allImages;
  }
  const croppedImageURIs = [];

  const cropImage = async (imageURI, source) => {
    if (source && source.preview_img) {
      const getNumberOfImages = () => {
        const leftPicture = source.left_picture ? source.left_picture : null;
        const left45Picture = source.left45_picture
          ? source.left45_picture
          : null;
        const frontPicture = source.front_picture ? source.front_picture : null;
        const backPicture = source.back_picture ? source.back_picture : null;
        const right45Picture = source.right45_picture
          ? source.right45_picture
          : null;
        const rightPicture = source.right_picture ? source.right_picture : null;

        return [
          leftPicture,
          left45Picture,
          frontPicture,
          backPicture,
          right45Picture,
          rightPicture,
        ].filter((image) => image !== null);
      };
      const imageNumber = getNumberOfImages();
      return new Promise((resolve, reject) => {
        Image.getSize(
          imageURI,
          async (originalWidth, originalHeight) => {
            const cropWidth = originalWidth / imageNumber.length;
            const croppedImages = [];

            try {
              for (let index = 0; index < imageNumber.length; index++) {
                const cropData = {
                  offset: { x: cropWidth * index, y: 0 },
                  size: { width: cropWidth, height: originalHeight },
                };

                let name;

                try {
                  const croppedURI = await ImageEditor.cropImage(
                    imageURI,
                    cropData,
                  );
                  croppedImages.push({ uri: croppedURI });
                } catch (error) {
                  console.error('Error in cropping image:', error);
                }
              }

              resolve(croppedImages);
            } catch (error) {
              reject(error);
            }
          },
          (error) => {
            reject(error);
          },
        );
      });
    } else {
      let divideNumber = source.numberItems;
      return new Promise((resolve, reject) => {
        Image.getSize(
          imageURI,
          async (originalWidth, originalHeight) => {
            const cropWidth = originalWidth / divideNumber;
            const croppedImages = [];

            try {
              for (let index = 0; index < divideNumber; index++) {
                const cropData = {
                  offset: { x: cropWidth * index, y: 0 },
                  size: { width: cropWidth, height: originalHeight },
                };

                try {
                  const croppedURI = await ImageEditor.cropImage(
                    imageURI,
                    cropData,
                  );
                  croppedImages.push({ uri: croppedURI });
                } catch (error) {
                  console.error('Error in cropping image:', error);
                }
              }

              resolve(croppedImages);
            } catch (error) {
              reject(error);
            }
          },
          (error) => {
            reject(error);
          },
        );
      });
    }
  };

  useEffect(() => {
    const split = async () => {
      const processedImages = await Promise.all(
        filteredData.map(async (item) => {
          const splitImages = await cropImage(
            item.preview_img || item.imgSource.uri,
            item,
          );
          return { item, splitImages };
        }),
      );
      setCroppedData(processedImages);
      if (
        processedImages &&
        processedImages[0] &&
        processedImages[0].splitImages
      ) {
        setImageSource(processedImages[0].splitImages[0].uri);
        setImageSource2(processedImages[0].splitImages[0].uri);
      } else {
        setImageSource(processedImages[0].item.imgSource.uri);
        setImageSource2(processedImages[0].item.imgSource.uri);
      }
    };

    split();
  }, []);
  useEffect(() => {
    if (croppedData && croppedData.length > 0) {
      setImageSource(croppedData[0].splitImages[selectedFilter].uri);
      setImageSource2(croppedData[0].splitImages[selectedFilter].uri);
    }
  }, [selectedFilter]);
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        {changeElements.length > 1 &&
          changeElements.map((item, index) => {
            let selected = selectedFilter == index;
            return (
              <RoundButton
                key={index}
                saveButton={selected}
                title={item.name ? item.name : item}
                // title={index}
                style={selected ? styles.button : styles.buttonDisabled}
                onPress={() => setSelectedFilter(index)}
              />
            );
          })}
      </View>
      <View style={{ flexDirection: 'row' }}>
        <View
          style={{
            flexDirection: 'column',
          }}>
          <FastImage
            style={{
              height: '90%',
              width: '100%',
            }}
            source={{
              uri: imgSource || null,
            }}
            resizeMode={FastImage.resizeMode.contain}
          />
          <SelectDropdown
            data={croppedData}
            onSelect={handleDropdownChange}
            defaultValueByIndex={0}
            // buttonTextAfterSelection={(selectedItem) =>
            //   selectedItem.item || selectedItem.key
            // }
            buttonTextAfterSelection={(selectedItem) =>
              selectedItem.item.name || selectedItem.item.key
            }
            rowTextForSelection={(selectedItem) =>
              selectedItem.item.name || selectedItem.item.key
            }
          />
        </View>
        <View style={{ flexDirection: 'column' }}>
          <FastImage
            style={{
              height: '90%',
              width: '100%',
            }}
            source={{ uri: imgSource2 || null }}
            resizeMode={FastImage.resizeMode.contain}></FastImage>
          <SelectDropdown
            data={croppedData}
            onSelect={handleDropdownChange2}
            defaultValueByIndex={0}
            buttonTextAfterSelection={(selectedItem) =>
              selectedItem.item.name || selectedItem.item.key
            }
            rowTextForSelection={(selectedItem) =>
              selectedItem.item.name || selectedItem.item.key
            }
          />
        </View>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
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
}));

export interface ICompareScreenProps {}

export default CompareScreen;
