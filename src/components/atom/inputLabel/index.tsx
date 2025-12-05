import React, { memo } from 'react';

import { Text } from '@components';
import { useStyles } from './styles';

const InputLabel = ({ label }: { label: string }) => {
  const styles = useStyles();
  return <Text label={label} style={styles.label} semibold />;
};

export default memo(InputLabel);
