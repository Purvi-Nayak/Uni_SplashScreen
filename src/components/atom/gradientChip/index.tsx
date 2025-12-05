import React, { memo } from 'react';

import { GradientView, Text } from '@components';
import { colors } from '@assets';

import { useStyles } from './styles';

interface GradientChipProps {
  label: string;
  angle?: number;
  colorsNew?: string[];
  Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
}

const GradientChip = ({ label, angle, colorsNew, Icon }: GradientChipProps) => {
  const styles = useStyles();

  return (
    <GradientView
      style={styles.wrapper}
      useAngle
      angle={angle ? angle : 175}
      colors={colorsNew ? colorsNew : [colors.blue4c, colors.purpule]}
    >
      {Icon && <Icon />}
      <Text label={label} style={styles.text} />
    </GradientView>
  );
};

export default memo(GradientChip);
