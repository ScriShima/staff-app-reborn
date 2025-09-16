import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Dimensions,
  Image,
  PermissionsAndroid,
  ActivityIndicator,
  Text,
  Platform,
} from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DrawingSvg from './components/DrawingSvg';
import { ReactNativeZoomableView } from '@openspacelabs/react-native-zoomable-view';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import TopContainer from './components/TopContainer';
import { captureRef } from 'react-native-view-shot'; // Step 1
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { selectClient } from 'containers/CurrentClient/slice/selectors';
import { selectLoading } from 'containers/Rejuvenation/slice/selectors';

import PickImage from './components/PickImage';
import ImageEditor from '@react-native-community/image-editor';
import BottomContainer from './components/BottomContainer';
import OptionsModal from './components/OptionsModal';
import RNFS from 'react-native-fs';
import shortid from 'shortid';
import { selectRejuvenationProducts } from 'containers/Rejuvenation/slice/selectors';
import CustomDropdown from './components/CustomDropdown';
import {
  addRejuvenationProcedureStart,
  getRejuvenationProductsStart,
  updateRejuvenationProcedureStart,
} from 'containers/Rejuvenation/slice/reducer';
import ProcedureInfo from './components/ProcedureInfo';
import { Toast } from 'react-native-toast-message/lib/src/Toast';

const { width, height } = Dimensions.get('window');

const DrawingScreen: React.FC<IDrawingScreenProps> = ({ route }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const { data } = route.params;
  const [paths, setPaths] = useState([]);
  const [redoPaths, setRedoPaths] = useState([]);
  const selectDropdownRef = useRef<SelectDropdown>(null);
  const [asynImg, setAsyncImg] = useState(null);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [showImagesList, setShowImagesList] = useState(false);
  const [pin, setPin] = useState('Pin');
  const [loadingSaveImages, setLoadingSaveImages] = useState(false);
  const [modalOption, setModalOption] = useState(null);
  const [procedureName, setProcedureName] = useState('');
  const [notes, setNotes] = useState('');
  const [showModal, setShowModal] = useState(true);
  const [cropImages, setCropImages] = useState([]);
  const [key, setKey] = useState(null);
  const date = moment().format('DD/MM/YY/hh:mm A');
  const [productsUsed, setProductsUsed] = useState([]);
  const [selectedOptions, setSelectedOptions] = useState({
    staff: '',
    form: '',
    booking: '',
  });
  const [disabledEdit, setDisabledEdit] = useState(!data.is_media);

  const [filterOptions, setFilterOptions] = useState([
    'Botulinum Toxin Injections',
    'Filler Injections',
    'Fat Injections',
    'Free Drawings',
  ]);
  const [crmImg, setCrmImg] = useState(true);

  const svgRef = useRef(null);
  let webProcedure: any = [];
  if (disabledEdit) {
    webProcedure = [data.preview_img];
  }

  const [backgroundImage, setBackgroundImage] = useState(() => {
    const leftPicture = data.left_picture ? data.left_picture : null;
    const left45Picture = data.left45_picture ? data.left45_picture : null;
    const frontPicture = data.front_picture ? data.front_picture : null;
    const backPicture = data.back_picture ? data.back_picture : null;
    const right45Picture = data.right45_picture ? data.right45_picture : null;
    const rightPicture = data.right_picture ? data.right_picture : null;

    return [
      leftPicture,
      left45Picture,
      frontPicture,
      backPicture,
      right45Picture,
      rightPicture,
    ].filter((image) => image !== null);
  });

  const client = useSelector(selectClient);
  const loadingRejuvenation = useSelector(selectLoading);
  const products = useSelector(selectRejuvenationProducts);
  useEffect(() => {
    if (data && data.backgroundImage) {
      setBackgroundImage(data.backgroundImage);
      if (data.paths) {
        setPaths(data.paths);
      }
    }
    if (data && data.products) {
      const allPaths = data.products.flatMap(
        (product) => product.injections_list,
      );
      setPaths(allPaths);
    }
    if (data && data.name) {
      setProcedureName(data.name);
    } else {
      const getAsyncData = async () => {
        let asyncData = await AsyncStorage.getItem('rejuvenations');
        let parseData = JSON.parse(asyncData);
        let name;
        if (parseData[client.id]) {
          name = `Procedure #${parseData[client.id].items.length + 1}`;
        } else {
          name = 'Procedure #1';
        }

        setProcedureName(name);
      };
      getAsyncData();
    }

    // selectDropdownRef.current.openDropdown();
  }, [data]);
  useEffect(() => {
    dispatch(getRejuvenationProductsStart());
  }, []);

  const savePaths = async () => {
    try {
      const backupPaths = [...paths];
      setLoadingSaveImages(true);
      const storedData = await AsyncStorage.getItem('rejuvenations');
      let dataToSave = {};

      if (storedData !== null) {
        dataToSave = JSON.parse(storedData);
      }

      const svgSnapshot = await captureRef(svgRef, {
        format: 'png',
        quality: 1,
        width: width,
        height: height,
      });
      setPaths([]);
      setTimeout(async () => {
        const svgSnapshotWithoutLine = await captureRef(svgRef, {
          format: 'png',
          quality: 1,
          width: width,
          height: height,
        });
        const croppedImages = await cropImage(svgSnapshotWithoutLine);
        await setCropImages(croppedImages);
        const formattedDate = moment().format('YYYY-MM-DD hh:mm:ss ');

        if (!dataToSave[client.id]) {
          dataToSave[client.id] = {
            items: [],
          };
        }
        const randomKey = shortid.generate();
        let imgName = `${client?.name}${client?.surname}${randomKey}`;

        if (data && data.imgName) {
          imgName = data.imgName;
        }
        const permissionGranted = await requestStoragePermission();
        if (permissionGranted) {
          const galleryPath = `${RNFS.ExternalStorageDirectoryPath}/Pictures/Crm`;
          const imageName = `${imgName}.png`;
          let imagePath = `${galleryPath}/${imageName}`;
          const fileExists = await RNFS.exists(imagePath);
          let newName = null;
          if (fileExists) {
            console.warn('file exist');
            await RNFS.unlink(imagePath); // Delete the existing file
            newName = `${client?.name}${client?.surname}${randomKey}`;
            imagePath = `${galleryPath}/${newName}.png`;
          }
          if (asynImg) {
            await RNFS.unlink(asynImg); // Delete the existing file
            newName = `${client?.name}${client?.surname}${randomKey}`;
            imagePath = `${galleryPath}/${newName}.png`;
          }
          try {
            await RNFS.mkdir(galleryPath);
            await RNFS.moveFile(svgSnapshot, imagePath);
            let crmImagePath = `file://${imagePath}`;
            setCrmImg(crmImagePath);
            let foundMatch = false;
            dataToSave[client.id].items = dataToSave[client.id].items.map(
              (item) => {
                if (
                  (data && item.key === data.key) ||
                  (data && item.key === key)
                ) {
                  foundMatch = true;
                  setAsyncImg(`file://${imagePath}`);
                  return {
                    ...item,
                    paths: paths,
                    imgName: newName ? newName : imgName,
                    backgroundImage: backgroundImage,
                    imgSource: {
                      uri: `file://${imagePath}`,
                      allImages: croppedImages,
                    },
                    numberItems: croppedImages.length,
                    notes: notes,
                    booking_id: selectedOptions.booking,
                    client_consent_form_id: selectedOptions.form,
                  };
                }
                return item;
              },
            );

            if (!foundMatch) {
              let _key = shortid.generate();
              setKey(_key);
              const newItem = {
                key: _key,
                paths: paths,
                imgName: imgName,
                name: procedureName,
                backgroundImage: backgroundImage,
                imgSource: {
                  uri: `file://${imagePath}`,
                  allImages: croppedImages,
                },
                numberItems: croppedImages.length,
                date_added: formattedDate,
                // procedure_type: imageSrc.procedure_type,
                procedure_type: data.procedure_type,
                notes: notes,
                booking_id: selectedOptions.booking,
                client_consent_form_id: selectedOptions.form,
                is_media: 1,
              };
              dataToSave[client.id].items.push(newItem);
              setAsyncImg(`file://${imagePath}`);
            }
          } catch (error) {
            console.error('Failed to save image to gallery:', error);
          }
        } else {
          Toast.show({
            text1: 'Failed to save file',
            type: 'error',
            visibilityTime: 3000,
          });
          setLoadingSaveImages(false);

          return;
        }
        await AsyncStorage.setItem('rejuvenations', JSON.stringify(dataToSave));
        setLoadingSaveImages(false);
        setPaths(backupPaths);
        Toast.show({
          text1: 'Rejuvenation saved local!',
          type: 'success',
          visibilityTime: 2000,
        });
      }, 300); // 0.3 seconds delay
    } catch (error) {
      console.error('Failed to save rejuvenations to AsyncStorage:', error);
      setLoadingSaveImages(false);
      Toast.show({
        text1: 'Rejuvenation not saved',
        type: 'error',
      });
    }
  };

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android' && Platform.Version > 32) {
      return true;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message:
            'This app needs access to your device storage to save images.',
          buttonPositive: 'OK',
          buttonNegative: 'Cancel',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.error('Error requesting storage permission:', error);
      return false;
    }
  };

  const cropImage = async (imageURI) => {
    return new Promise((resolve, reject) => {
      Image.getSize(
        imageURI,
        async (originalWidth, originalHeight) => {
          const cropWidth = originalWidth / backgroundImage.length;
          const croppedImages = [];

          try {
            for (let index = 0; index < backgroundImage.length; index++) {
              const cropData = {
                offset: { x: cropWidth * index, y: 0 },
                size: { width: cropWidth, height: originalHeight },
              };

              let name;
              if (backgroundImage.length === 2) {
                if (index === 0) {
                  name = 'Right(45°)';
                } else {
                  name = 'Left(45°)';
                }
              }
              if (backgroundImage.length === 3) {
                if (index === 0) name = 'Right';
                else if (index === 1) name = 'Front';
                else if (index === 2) name = 'Left';
              }
              if (backgroundImage.length === 4) {
                if (index === 0) name = 'Right';
                else if (index === 1) name = 'Front';
                else if (index === 2) name = 'Back';
                else if (index === 3) name = 'Left';
              }
              if (backgroundImage.length === 5) {
                if (index === 0) {
                  name = 'Right';
                } else if (index === 1) {
                  name = 'Right(45°)';
                } else if (index === 2) {
                  name = 'Front';
                } else if (index === 3) {
                  name = 'Left(45°)';
                } else if (index === 4) {
                  name = 'Left';
                }
              }

              try {
                const croppedURI = await ImageEditor.cropImage(
                  imageURI,
                  cropData,
                );
                croppedImages.push({ uri: croppedURI, name });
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
  };

  const handleNumberPress = (number) => {
    if (number === 'new') {
      setSelectedNumber(paths.length);
    } else {
      setSelectedNumber(number);
    }
  };

  const increaseSelectedNumber = (value) => {
    if (selectedNumber !== null) {
      const updatedPaths = [...paths];

      const selectedPath = { ...updatedPaths[selectedNumber] }; // Create a copy of the selected path object
      selectedPath.size = (parseFloat(selectedPath.size) + value).toFixed(1);
      updatedPaths[selectedNumber] = selectedPath; // Update the selected path in the copied array
      setPaths(updatedPaths);
    }
  };

  const decreaseSelectedNumber = (value) => {
    if (selectedNumber !== null) {
      const updatedPaths = [...paths];
      const selectedPath = { ...updatedPaths[selectedNumber] }; // Create a copy of the selected path object
      const result = parseFloat(selectedPath.size) - value;
      selectedPath.size = result >= 0 ? result.toFixed(1) : '0';
      updatedPaths[selectedNumber] = selectedPath; // Update the selected path in the copied array
      setPaths(updatedPaths);
    }
  };

  const choseQuantity = (value) => {
    if (selectedNumber !== null) {
      const updatedPaths = [...paths];
      const selectedPath = { ...updatedPaths[selectedNumber] }; // Create a copy of the selected path object
      selectedPath.size = value;
      updatedPaths[selectedNumber] = selectedPath; // Update the selected path in the copied array
      setPaths(updatedPaths);
    }
  };

  const handleUndo = () => {
    if (paths.length > 0) {
      setRedoPaths([...redoPaths, paths[paths.length - 1]]);
      setPaths(paths.slice(0, -1));
      setSelectedNumber(null);
    }
  };

  const handleRedo = () => {
    if (redoPaths.length > 0) {
      const lastRedoPath = redoPaths[redoPaths.length - 1];
      setPaths([...paths, lastRedoPath]);
      setRedoPaths(redoPaths.slice(0, -1));
    }
  };

  const handleClear = () => {
    setPaths([]);
    setSelectedNumber(null); // Reset the selected number when clearing
  };

  const handleDropdownChange = (selectedItem) => {
    setSelectedProduct(selectedItem);
    if (selectedNumber !== null) {
      const updatedPaths = [...paths];
      updatedPaths[selectedNumber].selectedProduct = selectedItem;
      setPaths(updatedPaths);
    }
  };

  const handleDelete = (index) => {
    if (index !== null && index !== undefined) {
      const updatedPaths = [...paths];
      updatedPaths.splice(index, 1);
      setPaths(updatedPaths);
      setSelectedNumber(null);
    }
    if (selectedNumber !== null) {
      const updatedPaths = [...paths];
      updatedPaths.splice(selectedNumber, 1);
      setPaths(updatedPaths);
      setSelectedNumber(null);
    }
  };

  const sentToCrm = async () => {
    //to add rejuvenation to crm
    setLoadingSaveImages(true);
    const currentDate = moment(date, 'DD/MM/YY/hh:mm A');
    const formattedDate = currentDate.format('DD/MM/YYYY');
    const formattedTime = currentDate.format('hh:mm A');
    const base64Image = await RNFS.readFile(crmImg, 'base64');
    let frontImg = null;
    let leftPicture = null;
    let rightPicture = null;
    let left45 = null;
    let right45 = null;
    let backPicture = null;
    if (cropImages && cropImages.length === 1) {
      frontImg = await RNFS.readFile(cropImages[0].uri, 'base64');
    }
    if (cropImages && cropImages.length === 2) {
      leftPicture = await RNFS.readFile(cropImages[0].uri, 'base64');
      rightPicture = await RNFS.readFile(cropImages[1].uri, 'base64');
    }
    if (cropImages && cropImages.length === 3) {
      frontImg = await RNFS.readFile(cropImages[1].uri, 'base64');
      leftPicture = await RNFS.readFile(cropImages[0].uri, 'base64');
      rightPicture = await RNFS.readFile(cropImages[2].uri, 'base64');
    }
    if (cropImages && cropImages.length === 5) {
      leftPicture = await RNFS.readFile(cropImages[0].uri, 'base64');
      left45 = await RNFS.readFile(cropImages[1].uri, 'base64');
      frontImg = await RNFS.readFile(cropImages[2].uri, 'base64');
      right45 = await RNFS.readFile(cropImages[3].uri, 'base64');
      rightPicture = await RNFS.readFile(cropImages[4].uri, 'base64');
    }
    if (cropImages && cropImages.length === 4) {
      leftPicture = await RNFS.readFile(cropImages[0].uri, 'base64');
      frontImg = await RNFS.readFile(cropImages[1].uri, 'base64');
      backPicture = await RNFS.readFile(cropImages[2].uri, 'base64');

      right45 = await RNFS.readFile(cropImages[3].uri, 'base64');
    }
    let products = paths.map((obj) => ({
      product_id: obj.id,
      color: obj.color,
    }));
    let injections = await paths.map(
      ({ id, product_type, x, y, color, size, drawing_style, line_data }) => ({
        product_id: id,
        product_type: product_type,
        x: x,
        y: y,
        angle: 0,
        color: color,
        size: size,
        drawing_style: drawing_style,
        line_data: line_data,
      }),
    );

    let rejDetails = await {
      client_id: client?.id,
      staff_id: selectedOptions.staff,
      type: data.procedure_type,
      name: procedureName,
      notes: notes,
      date: formattedDate,
      time: formattedTime,
      width: width,
      height: height,
      gender: client?.sex,
      booking_id: selectedOptions.booking,
      front_picture: frontImg,
      preview_img: base64Image,
      left_picture: leftPicture,
      left45_picture: left45,
      right_picture: rightPicture,
      right45_picture: right45,
      back_picture: backPicture,
      client_consent_form_id: selectedOptions.form,
      injections: injections,
      products: products,
      rejuvenation_id: data && data.products ? data.id : null,
      is_media: 1,
    };
    if (data && data.products) {
      await dispatch(updateRejuvenationProcedureStart(rejDetails));
    } else {
      await dispatch(addRejuvenationProcedureStart(rejDetails));
    }
    setLoadingSaveImages(false);
  };
  return (
    <>
      <ProcedureInfo
        showModal={showModal}
        setShowModal={setShowModal}
        selectedOptions={selectedOptions}
        setSelectedOptions={setSelectedOptions}
        procedureName={procedureName}
        setProcedureName={setProcedureName}
        notes={notes}
        setNotes={setNotes}
        date={date}
      />
      {loadingSaveImages && (
        <View
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            zIndex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}>
          <Text
            style={{
              fontSize: 18,
              textAlign: 'center',
              fontWeight: 'bold',
              color: theme.colors.primary,
              margin: theme.space.m,
            }}>
            Loading please wait
          </Text>
          <ActivityIndicator color={theme.colors.primary} size="large" />
        </View>
      )}
      {loadingRejuvenation && (
        <View
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            zIndex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}>
          <Text
            style={{
              fontSize: 18,
              textAlign: 'center',
              fontWeight: 'bold',
              color: theme.colors.primary,
              margin: theme.space.m,
            }}>
            Loading please wait!
          </Text>
          <ActivityIndicator color={theme.colors.primary} size="large" />
        </View>
      )}

      <TopContainer
        disabledEdit={disabledEdit}
        setShowModal={setShowModal}
        handleUndo={handleUndo}
        handleRedo={handleRedo}
        handleClear={handleClear}
        savePaths={savePaths}
        pin={pin}
        setPin={setPin}
        setShowImagesList={setShowImagesList}
        sentToCrm={sentToCrm}
        crmImg={crmImg}
      />
      {disabledEdit && (
        <Text style={styles.absoluteText}>
          This procedure took place in the WEB CRM. Please edit the procedure in
          the WEB CRM.
        </Text>
      )}
      <ReactNativeZoomableView
        maxZoom={10}
        contentWidth={300}
        contentHeight={150}>
        <DrawingSvg
          disabledEdit={disabledEdit}
          productsUsed={productsUsed}
          setProductsUsed={setProductsUsed}
          selectDropdownRef={selectDropdownRef}
          filterOptions={filterOptions}
          paths={paths}
          setPaths={setPaths}
          selectedNumber={selectedNumber}
          handleNumberPress={handleNumberPress}
          selectedProduct={selectedProduct}
          backgroundImage={disabledEdit ? webProcedure : backgroundImage}
          pin={pin}
          svgRef={svgRef}
        />
      </ReactNativeZoomableView>

      <View style={styles.bottomContainer}>
        <CustomDropdown
          selectDropdownRef={selectDropdownRef}
          products={products}
          handleDropdownChange={handleDropdownChange}
          selectedProduct={selectedProduct}
          selectedNumber={selectedNumber}
          paths={paths}
          productsUsed={productsUsed}
          disabledEdit={disabledEdit}
        />

        <BottomContainer
          disabledEdit={disabledEdit}
          paths={paths}
          selectedNumber={selectedNumber}
          decreaseSelectedNumber={decreaseSelectedNumber}
          increaseSelectedNumber={increaseSelectedNumber}
          handleDelete={handleDelete}
          setModalOption={setModalOption}
        />
        <PickImage
          showImageList={showImagesList}
          setShowImagesList={setShowImagesList}
          setBackgroundImage={setBackgroundImage}
          backgroundImage={backgroundImage}
          data={data}
        />
        <OptionsModal
          paths={paths}
          handleDelete={handleDelete}
          modalOption={modalOption}
          setModalOption={setModalOption}
          choseQuantity={choseQuantity}
          filterOptions={filterOptions}
          setFilterOptions={setFilterOptions}
        />
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  bottomContainer: {
    marginHorizontal: theme.space.s,
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  selectContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    alignItems: 'center',
  },
  selectText: {
    fontSize: theme.fontSizes.medium,
    marginLeft: theme.space.s,
    color: '#ff160c',
  },
  selectOption: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.textColor,
  },
  selectType: {
    fontSize: theme.fontSizes.small,
    color: '#ff160c',
  },
  absoluteText: {
    position: 'absolute',
    textAlign: 'center',
    left: 0,
    right: 0,
    top: '10%',
    zIndex: 1,
    fontSize: theme.fontSizes.large,
    color: theme.colors.activeTintColor,
  },
}));

export interface IDrawingScreenProps {
  route: any;
}
export default DrawingScreen;
