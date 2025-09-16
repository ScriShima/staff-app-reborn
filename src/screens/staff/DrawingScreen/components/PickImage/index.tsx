import {
  SafeAreaView,
  View,
  TouchableOpacity,
  PermissionsAndroid,
} from 'react-native';
import React, { useState } from 'react';
import { BottomSheet } from 'components/BottomSheet';
import { RoundButton } from 'components/RoundButton';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import CustomText from 'components/CustomText';
import {
  launchCamera,
  launchImageLibrary,
  ImagePickerResponse,
} from 'react-native-image-picker';

const lips = require('../../../../staff/ClientDetailsScreen/components/RejuvenationTab/Images/lips.png');
const faceLeft = require('../../../../staff/ClientDetailsScreen/components/RejuvenationTab/Images/faceLeft.png');
const faceLeftStraight = require('../../../../staff/ClientDetailsScreen/components/RejuvenationTab/Images/faceLeftStraight.png');
const faceCenter = require('../../../../staff/ClientDetailsScreen/components/RejuvenationTab/Images/faceCenter.png');
const faceRight = require('../../../../staff/ClientDetailsScreen/components/RejuvenationTab/Images/faceRight.png');
const faceRightStraight = require('../../../../staff/ClientDetailsScreen/components/RejuvenationTab/Images/faceRightStraight.png');

const defaultImages = [
  { images: 1, img: [{ src: lips, name: 'Lips' }], title: 'Lips' },
  {
    images: 2,
    img: [
      { src: faceLeft, name: 'Left(45°)' },
      { src: faceRight, name: 'Right(45°)' },
    ],
    title: 'Face(45°)',
  },
  {
    images: 3,
    img: [
      { src: faceLeft, name: 'Left' },
      { src: faceCenter, name: 'Front' },
      { src: faceRight, name: 'Right' },
    ],
    title: 'Face',
  },
  {
    images: 5,
    img: [
      { src: faceLeftStraight, name: 'Left' },
      { src: faceLeft, name: 'Left(45°)' },
      { src: faceCenter, name: 'Front' },
      { src: faceRight, name: 'Right' },
      { src: faceRightStraight, name: 'Right(45°)' },
    ],
    title: 'Face (5)',
  },
];

const PickImage: React.FC<IImagesListProps> = ({
  showImageList,
  setShowImagesList,
  data,
  setBackgroundImage,
  backgroundImage,
}) => {
  const styles = makeStyles();
  const [currentImage, setCurrentImage] = useState<{
    name: string;
    index: number;
  } | null>(null);

  const handleCameraPicker = (index: any) => {
    const requestCameraPermission = async () => {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'App Camera Permission',
            message: 'App needs access to your camera ',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          launchCamera({ mediaType: 'photo' }, (response) => {
            if (!response.didCancel && !response.error && response.assets) {
              const imageSource = { uri: response.assets[0].uri };
              let _newImages = [...backgroundImage];
              // _newImages[index].src = imageSource;
              _newImages[index] = imageSource;
              setBackgroundImage(_newImages);
              setCurrentImage(null);
              setShowImagesList(false);
            }
          });
        } else {
          console.log('Camera permission denied');
        }
      } catch (err) {
        console.warn(err);
      }
    };
    requestCameraPermission();
  };
  const handleImagePicker = (index: number) => {
    launchImageLibrary({}, (response: ImagePickerResponse) => {
      if (!response.didCancel && !response.error && response.assets) {
        const imageSource = { uri: response.assets[0].uri };
        let _newImages = [...backgroundImage];
        // _newImages[index].src = imageSource;
        _newImages[index] = imageSource;
        setBackgroundImage(_newImages);
        setCurrentImage(null);
        setShowImagesList(false);
      }
    });
  };
  const handleCancel = () => {
    setCurrentImage(null);
    setShowImagesList(false);
  };

  const handleDefaultImage = (index: number) => {
    const defaultImageIndex = defaultImages.findIndex(
      (defaultImage) => defaultImage.images === data.length,
    );

    if (defaultImageIndex !== -1) {
      const defaultImg = defaultImages[defaultImageIndex];
      let _newImages = [...backgroundImage];
      _newImages[index].src = defaultImg.img[index].src;
      setBackgroundImage(_newImages);
    }

    setCurrentImage(null);
    setShowImagesList(false);
  };
  return (
    <SafeAreaView>
      <BottomSheet
        visible={showImageList}
        onBackButtonPress={() => {
          setShowImagesList(false);
        }}
        onBackdropPress={() => {
          setShowImagesList(false);
        }}>
        {!currentImage ? (
          <View style={styles.container}>
            {backgroundImage.map((item: any, index: number) => {
              const procedureType = data.procedure_type || '';
              const changeTextLookup = {
                face: ['Right', 'Front', 'Left'],
                face3: ['Left(45°)', 'Right(45°)'],
                face2: ['Left', 'Left(45°)', 'Front', 'Right(45°)', 'Right'],
                breasts2: ['Left', 'Left(45°)', 'Front', 'Right(45°)', 'Right'],
                body: ['Right', 'Front', 'Back', 'Left'],
                scalp3: ['Right', 'Front', 'Left'],
                scalp5: ['Right', 'Top', 'Front', 'Back', 'Left'],
              };

              let changeText = '';
              if (item.name) {
                changeText = item.name;
              } else if (changeTextLookup[procedureType]) {
                changeText = changeTextLookup[procedureType][index] || '';
              } else {
                changeText = procedureType;
              }

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() =>
                    setCurrentImage({ name: item.name, index: index })
                  }>
                  <CustomText style={styles.text}>
                    Change {changeText} Picture
                  </CustomText>
                </TouchableOpacity>
              );
            })}

            <RoundButton
              containerStyle={{ width: '50%' }}
              saveButton
              style={styles.cancelButton}
              title={'Cancel'}
              onPress={() => setShowImagesList(false)}
            />
          </View>
        ) : (
          <View style={styles.container}>
            <CustomText style={styles.text}>
              Change {currentImage.name} picture
            </CustomText>

            <RoundButton
              containerStyle={{ width: '50%' }}
              saveButton
              style={styles.cancelButton}
              title={'Chose File'}
              onPress={() => handleImagePicker(currentImage.index)}
            />
            <RoundButton
              containerStyle={{ width: '50%' }}
              saveButton
              style={styles.cancelButton}
              title={'Camera'}
              onPress={() => handleCameraPicker(currentImage.index)}
            />
            <RoundButton
              containerStyle={{ width: '50%' }}
              saveButton
              style={styles.cancelButton}
              title={'Use Template'}
              onPress={() => handleDefaultImage(currentImage.index)}
            />
            <RoundButton
              containerStyle={{ width: '50%' }}
              style={styles.cancelButton}
              title={'Cancel'}
              onPress={() => handleCancel()}
            />
          </View>
        )}
      </BottomSheet>
    </SafeAreaView>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    alignItems: 'center',
    paddingVertical: theme.space.s,
    height: '100%',
    width: '100%',
    backgroundColor: theme.colors.background,
  },
  cancelButton: {
    borderColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    paddingVertical: theme.space.xs,
    paddingHorizontal: theme.space.s,
    marginVertical: theme.space.s,
  },
  text: {
    fontSize: theme.fontSizes.large,
    fontWeight: 'bold',
    color: theme.colors.textColor,
    padding: theme.space.xxs,
  },
}));

export interface IImagesListProps {
  showImageList: boolean;
  setShowImagesList: (value: boolean) => void;
  setBackgroundImage: (value: any) => void;
  data: any;
  backgroundImage: any;
}
export default PickImage;
