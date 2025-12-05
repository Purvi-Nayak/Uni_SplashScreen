import { Pressable } from 'react-native';
import React, { memo } from 'react';

import { Text } from '@components';

import { useStyles } from './styles';
import { VerticalCardIconProps } from './types';

const VerticalCardIcon = ({
  label,
  onPress,
  Icon,
  style,
}: VerticalCardIconProps) => {
  const styles = useStyles();
  return (
    <Pressable style={[styles.wrapper, style]} onPress={onPress}>
      {Icon && <Icon />}
      <Text label={label} style={styles.text} />
    </Pressable>
  );
};

export default memo(VerticalCardIcon);
