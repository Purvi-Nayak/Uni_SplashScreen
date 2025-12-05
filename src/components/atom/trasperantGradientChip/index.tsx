import React, { memo } from 'react';

import { GradientView, Text } from '@components';

import { useStyles } from './styles';
import { TransperantGradientChipProps } from './types';

const TransperantGradientChip = ({
  label,
  Icon,
  borderColor,
  colors,
  angle,
}: TransperantGradientChipProps) => {
  const styles = useStyles();

  return (
    <GradientView
      colors={colors}
      useAngle
      angle={angle ? angle : 100}
      style={[styles.wrapper, { borderColor: borderColor }]}
    >
      {Icon && <Icon />}
      <Text label={label} style={styles.text} />
    </GradientView>
  );
};

export default memo(TransperantGradientChip);
