import React, { useRef, useState, useEffect } from 'react';
import {
  Svg,
  Path,
  Text as SvgText,
  Rect,
  Image,
  Polygon,
} from 'react-native-svg';
import { PanResponder, Dimensions, View } from 'react-native';
import TextSvg from '../TextSvg';

const { width, height } = Dimensions.get('window');

const DrawingSvg: React.FC<IDrawingSvgProps> = ({
  paths,
  selectedNumber,
  handleNumberPress,
  setPaths,
  selectedProduct,
  backgroundImage,
  pin,
  svgRef,
  filterOptions,
  selectDropdownRef,
  productsUsed,
  setProductsUsed,
  disabledEdit,
}) => {
  const counter = useRef(1);
  const previousX = useRef(0);
  const previousY = useRef(0);
  const currentPath = useRef('');
  const [lastPressTime, setLastPressTime] = useState(0);
  const [doublePress, setDoublePress] = useState(false);
  const [editText, setEditText] = useState(false);

  const handlePanResponderGrant = (event) => {
    const currentTime = Date.now();
    const doublePressDelay = 300;

    if (currentTime - lastPressTime <= doublePressDelay) {
      if (!selectedProduct) {
        selectDropdownRef.current.openDropdown();
        return;
      }
      const { locationX, locationY } = event.nativeEvent;
      previousX.current = locationX;
      previousY.current = locationY;
      const newPath = `M${locationX},${locationY}`;
      currentPath.current = newPath;

      setProductsUsed([
        ...productsUsed,
        {
          product_id: selectedProduct.id,
          color: selectedProduct.color,
        },
      ]);
      setPaths([
        ...paths,
        {
          line_data: newPath,
          size: 0, // Set the number as 0.1 for all paths
          x: locationX,
          y: locationY,
          selectedProduct: selectedProduct,
          drawing_style: pin,
          text: pin === 'Text' ? 'Enter text here' : '',
          color: selectedProduct.color,
          product_type: selectedProduct.type,
          id: selectedProduct.id,
        },
      ]);
      handleNumberPress('new');
      if (pin === 'Text') {
        setEditText(true);
      }
      counter.current += 1;
      setDoublePress(true);
    } else {
      console.log('single press');
    }

    setLastPressTime(currentTime);
  };

  const handlePanResponderMove = (event) => {
    if (!selectedProduct) return; // Prevent drawing if no product is selected
    if (doublePress) {
      const { locationX, locationY } = event.nativeEvent;
      const line_data = `${currentPath.current}L${locationX},${locationY}`;
      currentPath.current = line_data;

      let updatedPaths = [...paths];

      if (updatedPaths.length > 0) {
        const previousPath = updatedPaths[updatedPaths.length - 1];
        updatedPaths[updatedPaths.length - 1] = {
          ...previousPath,
          line_data,
        };
      }
      setPaths(updatedPaths);
      previousX.current = locationX;
      previousY.current = locationY;
    }
  };

  const handlePanResponderRelease = () => {
    setDoublePress(false);
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: handlePanResponderGrant,
    onPanResponderMove: handlePanResponderMove,
    onPanResponderRelease: handlePanResponderRelease,
  });

  useEffect(() => {
    return () => {
      setLastPressTime(0);
    };
  }, []);
  const renderPin = (item, index) => {
    const {
      line_data,
      selectedProduct,
      size,
      x,
      y,
      drawing_style,
      text,
      color,
    } = item;
    const parsedX = Number(x);
    const parsedY = Number(y);

    switch (drawing_style) {
      case 'Pin':
        if (filterOptions.includes('Filler Injections'))
          return (
            <React.Fragment key={index}>
              {filterOptions.includes('Hide injection markers') ? null : (
                <View>
                  <Polygon
                    points={`${parsedX - 7},${parsedY + 20} ${parsedX},${
                      parsedY + 0
                    } ${parsedX + 7},${parsedY + 20}`}
                    fill={index === selectedNumber ? '#616161' : color}
                    strokeWidth={1}
                    onPress={() => handleNumberPress(index)}
                  />
                  <Rect
                    x={parsedX - 15}
                    y={parsedY + 15}
                    width={30}
                    height={30}
                    fill={index === selectedNumber ? '#616161' : color}
                    strokeWidth={1}
                    rx={15}
                    onPress={() => handleNumberPress(index)}
                  />
                </View>
              )}

              <SvgText
                x={parsedX - 0}
                y={parsedY + 35}
                fill="white"
                fontSize="16"
                textAnchor="middle"
                onPress={() => handleNumberPress(index)}>
                {size}
              </SvgText>
              <Path
                d={line_data}
                fill="none"
                stroke={color}
                strokeWidth={1.5}
              />
            </React.Fragment>
          );
        return null;
      case 'Dot':
        return (
          <React.Fragment key={index}>
            {filterOptions.includes('Hide injection markers') ? null : (
              <Rect
                x={parsedX - 2}
                y={parsedY + 0}
                width={7}
                height={7}
                fill={index === selectedNumber ? '#616161' : color}
                strokeWidth={1}
                rx={15}
                onPress={() => handleNumberPress(index)}
              />
            )}
            <Path d={line_data} fill="none" stroke={color} strokeWidth={1.5} />
          </React.Fragment>
        );
      case 'Free Hand':
        return (
          <React.Fragment key={index}>
            {filterOptions.includes('Free Drawings') ? (
              <Path
                d={line_data}
                fill="none"
                stroke={color}
                strokeWidth={1.5}
              />
            ) : null}
          </React.Fragment>
        );
      case 'Text':
        return (
          <React.Fragment key={index}>
            {filterOptions.includes('Hide Text') ? null : (
              <View>
                <Polygon
                  points={`${parsedX - 7},${parsedY - 40} ${parsedX},${
                    parsedY - 12
                  } ${parsedX + 7},${parsedY - 40}`}
                  fill={index === selectedNumber ? '#616161' : color}
                  strokeWidth={1}
                  onPress={() => {
                    handleNumberPress(index);
                    setEditText(true);
                  }}
                />
                <Rect
                  x={parsedX - 13}
                  y={parsedY - 55}
                  width={25}
                  height={25}
                  fill={index === selectedNumber ? '#616161' : color}
                  strokeWidth={1}
                  rx={5}
                  onPress={() => {
                    handleNumberPress(index);
                    setEditText(true);
                  }}
                />
                <SvgText
                  x={parsedX}
                  y={parsedY}
                  fill={color}
                  fontSize="16"
                  textAnchor="middle"
                  onPress={() => {
                    handleNumberPress(index);
                    setEditText(true);
                  }}>
                  {text}
                </SvgText>
              </View>
            )}
          </React.Fragment>
        );
      default:
        return null;
    }
  };

  return (
    <View>
      <Svg
        ref={svgRef}
        style={{ flex: 1 }}
        width={width}
        height={height}
        {...(disabledEdit ? {} : panResponder.panHandlers)}>
        {backgroundImage.map((image, index) => (
          <Image
            key={index}
            href={image && image.src ? image.src : image}
            x={(index * width) / backgroundImage.length}
            y={0}
            width={width / backgroundImage.length}
            height={height}
          />
        ))}
        {paths.map((item, index) => {
          return renderPin(item, index);
        })}
      </Svg>
      <TextSvg
        visible={editText}
        setEditText={setEditText}
        paths={paths}
        selectedNumber={selectedNumber}
        setPaths={setPaths}
      />
    </View>
  );
};

export interface IDrawingSvgProps {
  paths: any;
  selectedNumber: number | null;
  handleNumberPress: (value: number) => void;
  setPaths: (value: any) => void;
  setProductsUsed: (value: any) => void;
  productsUsed: any;
  selectedProduct: any;
  pin: string | null;
  backgroundImage: string;
  svgRef: any;
  filterOptions: string[];
  selectDropdownRef: any;
  disabledEdit: boolean;
}

export default DrawingSvg;
