import React, { memo } from 'react';
import { View, Image } from 'react-native';

import { IMAGES } from '@assets';

import useStyles from './styles';
import { ImageContainerProps } from './types';

const ImageContainer = ({ children, positions = [] }: ImageContainerProps) => {
  const styles = useStyles();
  return (
    <View style={styles.wrapper}>
      {positions?.includes(1) && (
        <>
          <Image
            source={IMAGES.LeftShadow}
            style={[styles.shadowTop, { transform: [{ rotate: '180deg' }] }]}
            resizeMode="contain"
          />
          <Image
            source={IMAGES.LeftShadowLight}
            style={[
              styles.shadowLightTop,
              { transform: [{ rotate: '180deg' }] },
            ]}
            resizeMode="contain"
          />
        </>
      )}
      {positions?.includes(2) && (
        <>
          <Image
            source={IMAGES.LeftShadow}
            style={styles.shadow}
            resizeMode="contain"
          />
          <Image
            source={IMAGES.LeftShadowLight}
            style={styles.shadowLight}
            resizeMode="contain"
          />
        </>
      )}
      {positions?.includes(3) && (
        <>
          <Image
            source={IMAGES.LeftShadowLight}
            style={styles.shadowLightMiddleLeft}
            resizeMode="contain"
          />
          <Image
            source={IMAGES.LeftShadowLight}
            style={styles.shadowLightMiddleLeftDown}
            resizeMode="contain"
          />
        </>
      )}
      {positions?.includes(4) && (
        <Image
          source={IMAGES.LeftShadowLight}
          style={[
            styles.shadowLightMiddleRight,
            { transform: [{ rotate: '180deg' }] },
          ]}
          resizeMode="contain"
        />
      )}
      {positions?.includes(5) && (
        <Image
          source={IMAGES.LeftShadow}
          style={[
            styles.shadowDarkBottomRight,
            { transform: [{ rotate: '180deg' }] },
          ]}
          resizeMode="contain"
        />
      )}
      {children}
    </View>
  );
};

export default memo(ImageContainer);
