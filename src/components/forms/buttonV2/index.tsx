import React, { memo } from 'react';
import { ActivityIndicator, Pressable } from 'react-native';

import { Text } from '@components';
import { colors } from '@assets';

import { responsive } from '@utils';
import { useStyles } from './styles';
import { ButtonV2Props } from './types';

const { height } = responsive;

const ButtonV2 = ({
  onPress,
  label,
  Icon,
  iconHeight = height(2),
  iconWidth = height(2),
  loader,
  style,
}: ButtonV2Props) => {
  const styles = useStyles();
  return (
    <Pressable onPress={onPress} style={[styles.wrapper, style]}>
      {loader ? (
        <ActivityIndicator color={colors.primary} />
      ) : (
        <>
          {Icon && (
            <Icon height={iconHeight} width={iconWidth} fill={colors.white} />
          )}
          {label && <Text label={label} bold style={styles.label} />}
        </>
      )}
    </Pressable>
  );
};

export default memo(ButtonV2);
