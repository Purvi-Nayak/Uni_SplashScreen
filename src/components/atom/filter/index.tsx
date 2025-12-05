import { Pressable } from 'react-native';
import React, { memo } from 'react';

import { Text } from '@components';
import { responsive } from '@utils';

import { useStyles } from './styles';
import { FilterProps } from './types';

const Filter = ({ label, Icon, onPress, style }: FilterProps) => {
  const styles = useStyles();
  const { height } = responsive;

  return (
    <Pressable style={[styles.wrapper, style]} onPress={onPress}>
      {Icon && <Icon height={height(1.5)} width={height(1.5)} />}
      <Text label={label} style={styles.text} />
    </Pressable>
  );
};

export default memo(Filter);
