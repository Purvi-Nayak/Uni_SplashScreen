import React, { memo } from 'react';
import LinearGradient from 'react-native-linear-gradient';

import { useStyles } from './styles';
import { GradientViewProps } from './types';
import { colors as themeColor } from '@assets';

const GradientView = ({
  ref,
  children,
  colors,
  style,
  ...rest
}: GradientViewProps) => {
  const styles = useStyles();

  const defaultColors: Array<string> = [themeColor.secondary, themeColor.white];

  const color: Array<string | number> =
    colors && colors?.length > 0 ? colors : defaultColors;

  // const wrapperStyles = {
  //   ...styles.wrapper,
  //   ...style,
  // };

  const wrapperStyles = [styles.wrapper, style];

  if (children) {
    return (
      <LinearGradient ref={ref} {...rest} colors={color} style={wrapperStyles}>
        {children}
      </LinearGradient>
    );
  }

  return (
    <LinearGradient ref={ref} {...rest} colors={color} style={wrapperStyles} />
  );
};

export default memo(GradientView);
