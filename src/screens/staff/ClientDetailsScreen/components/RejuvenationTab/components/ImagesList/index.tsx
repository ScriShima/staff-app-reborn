import {
  SafeAreaView,
  View,
  TouchableOpacity,
  Dimensions,
  Text,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { BottomSheet } from 'components/BottomSheet';
import { RoundButton } from 'components/RoundButton';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import CustomText from 'components/CustomText';
import FastImage from 'react-native-fast-image';
import { useFocusEffect } from '@react-navigation/native';

const lips = require('../../Images/lips.png');
const faceLeft = require('../../Images/faceLeft.png');
const faceLeftStraight = require('../../Images/faceLeftStraight.png');
const faceCenter = require('../../Images/faceCenter.png');
const faceRight = require('../../Images/faceRight.png');
const faceRight_3 = require('../../Images/faceRight_3.png');
const faceLeft_3 = require('../../Images/faceLeft_3.png');
const faceLeft_5 = require('../../Images/faceLeft_5.png');
const faceCenter_5 = require('../../Images/faceCenter_5.png');
const faceRight_5 = require('../../Images/faceRight_5.png');
const faceRightStraight = require('../../Images/faceRightStraight.png');
const document = require('../../Images/document.png');
const ears = require('../../Images/ears.png');
const breast = require('../../Images/breast.png');
const bodyRight = require('../../Images/bodyRight.png');
const bodyFront = require('../../Images/bodyFront.png');
const bodyBack = require('../../Images/bodyBack.png');
const bodyLeft = require('../../Images/bodyLeft.png');
const breastLeft = require('../../Images/breastLeft.png');
const breastLeft45 = require('../../Images/breastLeft45.png');
const breastCenter = require('../../Images/breastCenter.png');
const breastRight45 = require('../../Images/breastRight45.png');
const breastRight = require('../../Images/breastRight.png');
const femaleBodyAnatomy = require('../../Images/femaleBodyAnatomy.png');
const facialWrinkles = require('../../Images/facialWrinkles.png');
const femaleFaceAnatomy = require('../../Images/femaleFaceAnatomy.png');
const femaleFaceAnatomyHalf = require('../../Images/femaleFaceAnatomyHalf.png');
const femaleFaceAnatomyMuscles = require('../../Images/femaleFaceAnatomyMuscles.png');
const femaleFaceAnatomyMusclesNamed = require('../../Images/femaleFaceAnatomyMusclesNamed.png');
const femaleFaceAnatomy2 = require('../../Images/femaleFaceAnatomy2.png');
const bodyAnatomy = require('../../Images/bodyAnatomy.png');
const scalpRight = require('../../Images/scalpRight.png');
const scalpFront = require('../../Images/scalpFront.png');
const scalpBack = require('../../Images/scalpBack.png');
const scalpTop = require('../../Images/scalpTop.png');
const scalpLeft = require('../../Images/scalpLeft.png');
const scalpRight2 = require('../../Images/scalpRight2.png');
const scalpRight3 = require('../../Images/scalpRight3.png');
const scalpFront2 = require('../../Images/scalpFront2.png');
const scalpFront3 = require('../../Images/scalpFront3.png');
const scalpTop2 = require('../../Images/scalpTop2.png');
const scalpBack2 = require('../../Images/scalpBack2.png');
const scalpLeft2 = require('../../Images/scalpLeft2.png');

const { width, height } = Dimensions.get('window');

const ImagesList: React.FC<IImagesListProps> = ({
  showImageList,
  setShowImagesList,
  setBackgroundImage,
}) => {
  const styles = makeStyles();
  const [data, setData] = useState([]);
  const handleImageSelection = (image: string) => {
    setShowImagesList(false);
    setBackgroundImage(image);
  };

  useFocusEffect(
    React.useCallback(() => {
      const defaultImages = [
        {
          images: 1,
          backgroundImage: [{ src: lips, name: 'Lips' }],
          title: 'Lips',
          procedure_type: 'lips',
          is_media: 1,
        },
        {
          images: 2,
          backgroundImage: [
            { src: faceLeft, name: 'Left(45°)' },
            { src: faceRight, name: 'Right(45°)' },
          ],
          title: 'Face (45°)',
          procedure_type: 'face3',
          is_media: 1,
        },
        {
          images: 3,
          backgroundImage: [
            { src: faceRight_3, name: 'Right' },
            { src: faceCenter, name: 'Front' },
            { src: faceLeft_3, name: 'Left' },
          ],
          title: 'Face',
          procedure_type: 'face',
          is_media: 1,
        },
        {
          images: 5,
          backgroundImage: [
            { src: faceLeftStraight, name: 'Left' },
            { src: faceLeft_5, name: 'Left(45°)' },
            { src: faceCenter_5, name: 'Front' },
            { src: faceRightStraight, name: 'Right(45°)' },
            { src: faceRight_5, name: 'Right' },
          ],
          title: 'Face (5)',
          procedure_type: 'face2',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: null, name: 'Document' }],
          title: 'Document',
          procedure_type: 'document',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: ears, name: 'Ear' }],
          title: 'Ear',
          procedure_type: '',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: breast, name: 'breast' }],
          title: 'Breast',
          procedure_type: 'breasts',
          is_media: 1,
        },
        {
          images: 4,
          backgroundImage: [
            { src: bodyRight, name: 'Right' },
            { src: bodyFront, name: 'Front' },
            { src: bodyBack, name: 'Back' },
            { src: bodyLeft, name: 'Left' },
          ],
          title: 'Body',
          procedure_type: 'body',
          is_media: 1,
        },
        {
          images: 5,
          backgroundImage: [
            { src: breastRight, name: 'breastRight' },
            { src: breastRight45, name: 'breastRight45' },
            { src: breastCenter, name: 'breastCenter' },
            { src: breastLeft45, name: 'breastLeft45' },
            { src: breastLeft, name: 'breastLeft' },
          ],
          title: 'Breasts (5)',
          procedure_type: 'breasts2',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [
            { src: femaleBodyAnatomy, name: 'femaleBodyAnatomy' },
          ],
          title: 'Female body anatomy',
          procedure_type: 'female_body_anatomy',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: facialWrinkles, name: 'facialWrinkles' }],
          title: 'Female Common Types of Facial Wrinkles',
          procedure_type: 'female_common_types_of_facial_wrinkles',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [
            { src: femaleFaceAnatomy, name: 'femaleFaceAnatomy' },
          ],
          title: 'Female face Anatomy',
          procedure_type: 'female_face_anatomy_1',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [
            { src: femaleFaceAnatomyHalf, name: 'femaleFaceAnatomyHalf' },
          ],
          title: 'Female face Anatomy Half',
          procedure_type: 'female_face_anatomy_half',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [
            { src: femaleFaceAnatomyMuscles, name: 'femaleFaceAnatomyMuscles' },
          ],
          title: 'Female face anatomy Muscles',
          procedure_type: 'female_face_anatomy_muscles',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [
            {
              src: femaleFaceAnatomyMusclesNamed,
              name: 'femaleFaceAnatomyMusclesNamed',
            },
          ],
          title: 'Female face anatomy Muscles named',
          procedure_type: 'female_face_anatomy_muscles_named',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [
            { src: femaleFaceAnatomy2, name: 'femaleFaceAnatomy2' },
          ],
          title: 'Female face Anatomy',
          procedure_type: 'female_face_anatomy_names',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: bodyAnatomy, name: 'bodyAnatomy' }],
          title: 'Body Anatomy',
          procedure_type: 'male_body_anatomy',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: scalpRight, name: 'scalpRight' }],
          title: 'Scalp Right',
          procedure_type: 'scalp_r',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: scalpFront, name: 'scalpFront' }],
          title: 'Scalp Front',
          procedure_type: 'scalp_f',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: scalpBack, name: 'scalpBack' }],
          title: 'Scalp Back',
          procedure_type: 'scalp_b',
          is_media: 1,
        },
        {
          images: 1,
          backgroundImage: [{ src: scalpTop, name: 'scalpTop' }],
          title: 'Scalp Top',
          procedure_type: 'scalp_t',
          is_media: 1,
        },
        {
          images: 3,
          backgroundImage: [
            { src: scalpRight2, name: 'Right' },
            { src: scalpFront2, name: 'Front' },
            { src: scalpLeft, name: 'Left' },
          ],
          title: 'Scalp',
          procedure_type: 'scalp3',
          is_media: 1,
        },
        {
          images: 5,
          backgroundImage: [
            { src: scalpRight3, name: 'Right' },
            { src: scalpTop2, name: 'Top' },
            { src: scalpFront3, name: 'Front' },
            { src: scalpBack2, name: 'Back' },
            { src: scalpLeft2, name: 'Left' },
          ],
          title: 'Scalp (5)',
          procedure_type: 'scalp5',
          is_media: 1,
        },
      ];
      setData(defaultImages);
    }, []),
  );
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
        <View style={styles.container}>
          <CustomText style={styles.text}>Select Procedure Type </CustomText>

          <ScrollView>
            <View style={styles.imagesContainer}>
              {data.map((item, index) => (
                <View style={styles.imageContainer} key={index}>
                  <TouchableOpacity
                    style={{ flexDirection: 'row' }}
                    onPress={() => handleImageSelection(item)}>
                    {item.backgroundImage.map((image, imageIndex) => (
                      <FastImage
                        key={imageIndex}
                        source={image.src || document}
                        style={[
                          styles.image,
                          {
                            width: (width * 0.3) / item.backgroundImage.length,
                          },
                        ]}
                        resizeMode={FastImage.resizeMode.contain}
                      />
                    ))}
                  </TouchableOpacity>
                  <Text style={styles.procedureName}>{item.title}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
          <RoundButton
            containerStyle={{ width: '50%' }}
            saveButton
            style={styles.cancelButton}
            title={'Cancel'}
            onPress={() => setShowImagesList(false)}
          />
        </View>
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
  image: {
    height: height * 0.2,
    resizeMode: 'contain',
    backgroundColor: '#FFF',
  },

  cancelButton: {
    borderColor: theme.colors.primary,
    borderWidth: 1,
    marginHorizontal: theme.space.s,
    borderRadius: theme.space.xxs,
    padding: theme.space.s,
  },
  text: {
    fontSize: theme.fontSizes.large,
    color: theme.colors.textColor,
    fontWeight: 'bold',
  },
  procedureName: {
    fontSize: theme.fontSizes.medium,
    color: '#000000',
    textAlign: 'center',
    backgroundColor: '#FFF',
    fontWeight: 'bold',
  },
  imagesContainer: {
    flexDirection: 'row',
    margin: theme.space.s,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  imageContainer: {
    margin: theme.space.xs,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: theme.colors.inactiveTintColor,
  },
}));

export interface IImagesListProps {
  showImageList: boolean;
  setShowImagesList: (value: boolean) => void;
  setBackgroundImage: (value: any) => void;
}
export default ImagesList;
