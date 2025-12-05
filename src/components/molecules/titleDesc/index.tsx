import { View } from 'react-native';
import React, { memo } from 'react';
import { Text } from '@components';
import { useStyles } from './styles';

type TitleDescProps = {
  title: string;
  desc?: string;
};

const TitleDesc = ({ title, desc }: TitleDescProps) => {
  const styles = useStyles();

  return (
    <View style={styles.wrapper}>
      <Text label={title} bold style={styles.title} />
      {desc && <Text label={desc} style={styles.text} />}
    </View>
  );
};

export default memo(TitleDesc);
