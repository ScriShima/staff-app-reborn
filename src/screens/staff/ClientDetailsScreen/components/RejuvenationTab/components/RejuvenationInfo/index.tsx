import { Dimensions, Text, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { RoundButton } from 'components/RoundButton';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';
import SelectDropdown from 'react-native-select-dropdown';
import CustomText from 'components/CustomText';
import RNFS from 'react-native-fs';
import shortid from 'shortid';
import { captureRef } from 'react-native-view-shot';
import FastImage from 'react-native-fast-image';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import RNFetchBlob from 'rn-fetch-blob';

const { width, height } = Dimensions.get('window');

const RejuvenationInfo: React.FC<IRejuvenationInfoProps> = ({
  item,
  handlePressView,
  handleDelete,
  compare,
  crm,
  handleDeleteCrm,
  client,
}) => {
  const [overview, setOverview] = useState(false);
  const styles = makeStyles();
  const theme = useTheme();
  const handlePress = (item) => {
    if (item && item.preview_img) {
      handleDeleteCrm(item);
    } else {
      handleDelete(item);
    }
  };
  const handleOptionSelect = (value, index) => {
    switch (index) {
      case 0:
        setOverview('overview');

        break;
      case 1:
        setOverview('images');
        break;
      case 2:
        console.log('Export PDF selected');
        break;
      case 3:
        console.log('Email PDF selected');
        break;
      default:
        break;
    }
  };

  const renderImage = (overview, setOverview, client) => {
    const svgRef = useRef(null);

    useEffect(() => {
      if (overview === 'overview') {
        const makeFile = async () => {
          try {
            const svgSnapshot = await captureRef(svgRef, {
              format: 'png',
              quality: 1,
              width: width,
              height: height,
            });
            const galleryPath = `${RNFS.ExternalStorageDirectoryPath}/Pictures/Crm`;
            const randomKey = shortid.generate();
            let _imgName = item.name.replace(/[\s#]+/g, '');
            let _client = client.name + '_' + client.surname + '_';
            let name = _client + _imgName + randomKey + '.png';
            let imagePath = `${galleryPath}/${name}`;
            await RNFS.mkdir(galleryPath);
            await RNFS.moveFile(svgSnapshot, imagePath);
            await setOverview(false);
            Toast.show({
              text1: `File save in :  ${imagePath}`,
              type: 'success',
              visibilityTime: 2000,
            });
          } catch (error) {
            console.error('Error:', error);
            await setOverview(false);
          }
        };
        makeFile();
      }
      if (overview === 'images') {
        const makeFile = async () => {
          try {
            if (item && item.imgSource && item.imgSource.allImages) {
              const clientName = client.name + '_' + client.surname;
              const procedureName = item.name.replace(/[\s#]+/g, '');
              const formattedDate = item.date_added.replace(/:/g, '-');
              const folderName = `${clientName}_${procedureName}_${formattedDate}`;
              const galleryPath = `${RNFS.ExternalStorageDirectoryPath}/Pictures/Crm/${folderName}`;
              await RNFS.mkdir(galleryPath);
              for (let i = 0; i < item.imgSource.allImages.length; i++) {
                const randomKey = shortid.generate();
                let name = `${clientName}_${procedureName}_${randomKey}_${i}.png`;
                let imagePath = `${galleryPath}/${name}`;
                await RNFS.copyFile(item.imgSource.allImages[i].uri, imagePath);
                if (i === 0) {
                  let _imgName = item.name.replace(/[\s#]+/g, '');
                  let _client = client.name + '_' + client.surname + '_';
                  let name = _client + _imgName + randomKey + '.png';
                  let imagePath = `${galleryPath}/${name}`;
                  await RNFS.copyFile(item.imgSource.uri, imagePath);
                }
              }
              await setOverview(false);
              Toast.show({
                text1: `Files saved in: ${galleryPath}`,
                type: 'success',
                visibilityTime: 2000,
              });
            }
            if (item && item.preview_img) {
              const downloadImages = async (imageUrls) => {
                const { config, fs } = RNFetchBlob;
                const clientName = client.name + '_' + client.surname;
                const procedureName = item.name.replace(/[\s#]+/g, '');
                const formattedDate = item.date_added.replace(/:/g, '-');
                const folderName = `${clientName}_${procedureName}_${formattedDate}`;
                const galleryPath = `${RNFS.ExternalStorageDirectoryPath}/Pictures/Crm/${folderName}`;

                await RNFS.mkdir(galleryPath);

                const validUrls = imageUrls.filter((url) => url); // Remove empty URLs

                const promises = validUrls.map((imageUrl, index) => {
                  var date = new Date();
                  var ext = '.png';
                  const options = {
                    fileCache: true,
                    addAndroidDownloads: {
                      useDownloadManager: true,
                      notification: true,
                      path:
                        galleryPath +
                        `/image_${index}_${Math.floor(
                          date.getTime() + date.getSeconds() / 2,
                        )}${ext}`,
                      description: 'Image',
                    },
                  };
                  return config(options).fetch('GET', imageUrl);
                });

                try {
                  const results = await Promise.all(promises);
                  results.forEach((res, index) => {
                    console.log(`File ${index + 1} saved to:`, res.path());
                  });

                  Toast.show({
                    text1: `Files saved in: ${galleryPath}`,
                    type: 'success',
                    visibilityTime: 2000,
                  });
                  setOverview(false);
                } catch (error) {
                  console.error('Error:', error);
                }
              };

              const imageUrls = [
                item.preview_img,
                item.front_picture,
                item.back_picture,
                item.left_picture,
                item.left45_picture,
                item.right_picture,
                item.right45_picture,
              ];
              downloadImages(imageUrls);
            }
          } catch (error) {
            console.error('Error:', error);
            await setOverview(false);
          }
        };
        makeFile();
      }
    }, [overview]);
    return (
      <FastImage
        ref={svgRef}
        style={{
          height: overview === 'overview' || overview === 'images' ? height : 0,
          width: width,
          backgroundColor: 'white',
          position: 'absolute',
          top: 0,
          left: 2000,
        }}
        source={{
          uri:
            overview === 'overview' || overview === 'images'
              ? item.preview_img || item.imgSource.uri
              : null,
        }}
        resizeMode={FastImage.resizeMode.contain}>
        {overview === 'overview' && (
          <Text style={styles.textDetails}>
            {client.name + ' ' + client.surname} - {item.name}
          </Text>
        )}
        {overview === 'overview' && (
          <Text style={styles.textDetails}>{item.date_added}</Text>
        )}
      </FastImage>
    );
  };
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.text}>{item.name}</Text>
        <Text style={styles.text}>Date: {item.date || item.date_added}</Text>
      </View>
      {renderImage(overview, setOverview, client)}
      <View style={{ flexDirection: 'row' }}>
        <IconComponent
          iconSet={crm ? 'MaterialCommunityIcons' : 'Feather'}
          name={crm ? 'cloud' : 'hard-drive'}
          size={25}
          color={theme.colors.primary}
        />
        <RoundButton
          saveButton
          title={'View'}
          style={styles.button}
          onPress={() => handlePressView(item)}
        />
        <RoundButton
          saveButton
          title={'Compare'}
          style={styles.button}
          onPress={() => compare(item)}
        />

        <SelectDropdown
          data={['Export Overview', 'Export Images', 'Export PDF', 'Email PDF']}
          dropdownStyle={{ width: 200 }}
          rowTextStyle={{ fontSize: theme.fontSizes.medium }}
          defaultValueByIndex={0}
          onSelect={(value, index) => handleOptionSelect(value, index)}
          renderCustomizedButtonChild={() => {
            return (
              <View style={[styles.exportContainer]}>
                <CustomText style={[styles.exportButton]}>Export</CustomText>
                <View style={styles.iconContainer}>
                  <IconComponent
                    iconSet={'Feather'}
                    name={'chevron-down'}
                    size={15}
                    color={'white'}
                  />
                </View>
              </View>
            );
          }}
          buttonStyle={{
            width: 120,
            height: 'auto',
            backgroundColor: 'transparent',
          }}
        />
        <RoundButton
          saveButton
          title={'Delete'}
          style={styles.deleteButton}
          onPress={() => handlePress(item)}
        />
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: theme.space.xs,
    alignItems: 'center',
  },

  text: {
    fontSize: theme.fontSizes.medium,
    color: 'white',
  },
  textDetails: {
    marginHorizontal: theme.space.s,
    color: 'red',
    fontSize: theme.fontSizes.medium,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.space.xs,
    paddingVertical: theme.space.xxs,
    borderColor: theme.colors.primary,
    borderRadius: 0,
    marginHorizontal: theme.space.xs,
  },
  deleteButton: {
    backgroundColor: '#d9534f',
    paddingHorizontal: theme.space.xs,
    paddingVertical: theme.space.xxs,
    borderColor: '#d9534f',
    borderRadius: 0,
    marginHorizontal: theme.space.xs,
  },
  exportContainer: {
    backgroundColor: theme.colors.primary,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    padding: theme.space.xs,
    flexDirection: 'row',
    justifyContent: 'center',

    alignItems: 'center',
  },

  exportButton: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
}));

export interface IRejuvenationInfoProps {
  item: any;
  handlePressView: (value: any) => void;
  handleDelete: (value: any) => void;
  compare: (value: any) => void;
  crm: boolean;
  handleDeleteCrm: (value: any) => void;
  client: any;
}

export default RejuvenationInfo;
