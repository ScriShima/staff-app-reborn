import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import {
  Animated,
  SafeAreaView,
  ScrollView,
  useWindowDimensions,
  View,
  ViewPropTypes,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import styles from './styles';
import { FormattedMessage } from 'components/FormattedMessage';

const Slider = ({ slides, imageContainerStyles, imageStyles }) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false },
        )}
        scrollEventThrottle={1}>
        {slides.map(({ image, title, description }) => (
          <View
            key={`${image.uri}${title.scope}`}
            style={{
              width: windowWidth,
              paddingHorizontal: 20,
              ...imageContainerStyles,
            }}>
            <FastImage
              style={{
                height: windowHeight * 0.63,
                ...imageStyles,
              }}
              source={image}
              resizeMode={FastImage.resizeMode.contain}
            />
            <View style={styles.textContainer}>
              <FormattedMessage
                style={[styles.title, { textAlign: 'center' }]}
                {...title}
              />
              <FormattedMessage style={styles.description} {...description} />
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.indicatorContainer}>
        {slides.map(({ image, title }, imageIndex) => {
          const width = scrollX.interpolate({
            inputRange: [
              windowWidth * (imageIndex - 1),
              windowWidth * imageIndex,
              windowWidth * (imageIndex + 1),
            ],
            outputRange: [8, 16, 8],
            extrapolate: 'clamp',
          });
          const backgroundColor = scrollX.interpolate({
            inputRange: [
              windowWidth * (imageIndex - 1),
              windowWidth * imageIndex,
              windowWidth * (imageIndex + 1),
            ],
            outputRange: ['silver', 'grey', 'silver'],
            extrapolate: 'clamp',
          });
          return (
            <Animated.View
              key={`${image.uri}${title.scope}`}
              style={[styles.normalDot, { width }, { backgroundColor }]}
            />
          );
        })}
      </View>
    </SafeAreaView>
  );
};

Slider.propTypes = {
  slides: PropTypes.arrayOf(PropTypes.object).isRequired,
  imageContainerStyles: ViewPropTypes.style,
  imageStyles: ViewPropTypes.style,
};

Slider.defaultProps = {
  imageContainerStyles: null,
  imageStyles: null,
};

export default Slider;
