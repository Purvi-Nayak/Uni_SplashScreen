import React, { memo } from 'react';
import { Text as AppText } from 'react-native';

import { colors, fonts } from '@assets';
import { responsive } from '@utils';
import { AppTextProps } from './types';

const Text = ({
  label,
  medium,
  semibold,
  bold,
  color,
  ...rest
}: AppTextProps) => {
  const { height } = responsive;

  const fontFamily = medium
    ? fonts.medium
    : semibold
    ? fonts.semibold
    : bold
    ? fonts.bold
    : fonts.regular;

  const colorT = color || rest.style?.color || colors.white;
  const fontSize = rest.style?.fontSize || height(1.8);

  return (
    // <AppText
    //   {...rest}
    //   style={[
    //     rest.style,
    //     { fontFamily, color: colorT, fontSize, includeFontPadding: false },
    //   ]}
    // >
    //   {label}
    // </AppText>
    <AppText
      {...rest}
      style={[
        rest.style,
        { fontFamily, color: colorT, fontSize, includeFontPadding: false },
      ]}
    >
      {label}
    </AppText>
  );
};

export default memo(Text);
