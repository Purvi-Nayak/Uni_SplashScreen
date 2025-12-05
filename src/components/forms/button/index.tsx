import React, { memo } from 'react';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import { colors as themeColor } from '@assets';

import { GradientView, Text } from '@components';
import { helpers, responsive } from '@utils';

import { useStyles } from './styles';
import { ButtonProps } from './types';
import GradientText from '../gradientText';

const Button = ({
  label,
  onPress,
  style,
  colors,
  loader,
  Icon,
  angle,
  isColorText,
  isBottom = false,
}: ButtonProps) => {
  const { activeOpacity } = helpers;

  const styles = useStyles(style?.height);

  const { height } = responsive;

  const wrapperStyles = {
    ...styles.wrapper,
    ...style,
    ...(isBottom && styles.bottom),
  };

  const isColor: boolean = (colors && colors?.length > 0) || false;
  return (
    <TouchableOpacity activeOpacity={activeOpacity} onPress={onPress}>
      <GradientView
        colors={isColor ? colors : [themeColor.blue3E, themeColor.blue7D]}
        style={wrapperStyles}
        useAngle
        angle={angle ? angle : 50}
      >
        {[
          loader ? (
            <ActivityIndicator key="loader" color={themeColor.primary} />
          ) : isColorText ? (
            <View key="colorText" style={styles.labelWrapper}>
              {Icon && <Icon height={height(1.5)} width={height(1.5)} />}
              <GradientText style={styles.label} semibold>
                {label}
              </GradientText>
            </View>
          ) : (
            <View key="text" style={styles.labelWrapper}>
              {Icon && <Icon height={height(1.5)} width={height(1.5)} />}
              <Text label={label} style={styles.label} semibold />
            </View>
          ),
        ]}
      </GradientView>
    </TouchableOpacity>
  );
};

export default memo(Button);
