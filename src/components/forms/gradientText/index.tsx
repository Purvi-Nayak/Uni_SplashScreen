import React, { memo } from 'react';
import { Text, Platform } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';

import { fonts, colors as themeColors } from '@assets';
import { responsive } from '@utils';

interface GradientTextProps {
  colors?: string[];
  [x: string]: any;
  medium?: boolean;
  semibold?: boolean;
  bold?: boolean;
}

const GradientText = ({
  colors,
  medium,
  semibold,
  bold,
  ...rest
}: GradientTextProps) => {
  const { height, width } = responsive;

  const fontFamily = medium
    ? fonts.medium
    : semibold
    ? fonts.semibold
    : bold
    ? fonts.bold
    : fonts.regular;

  const fontSize = rest.style?.fontSize || height(1.5);

  const colorList =
    colors && colors.length > 0
      ? colors
      : [themeColors.secondary, themeColors.darkBlue];

  const maskedElement = (
    <Text
      {...rest}
      style={[
        rest.style,
        {
          fontSize,
          fontFamily,
          ...(Platform.OS === 'android' ? { opacity: 1 } : {}),
          color: themeColors.primary,
        },
      ]}
    />
  );

  return (
    <MaskedView maskElement={maskedElement}>
      <LinearGradient
        colors={colorList}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text
          {...rest}
          style={[
            rest.style,
            {
              fontSize,
              fontFamily,
              opacity: 0,
            },
          ]}
        />
      </LinearGradient>
    </MaskedView>
  );
};

export default memo(GradientText);
