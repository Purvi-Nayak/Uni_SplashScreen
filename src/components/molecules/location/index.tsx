import React, { memo } from 'react';
import { View, Image } from 'react-native';

import { Button, Text } from '@components';
import { colors, IMAGES } from '@assets';

import { useStyles } from './styles';

const Location = ({ onSubmit }) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <Image source={IMAGES.location} style={styles.image} />
      <Text label={'Enable Location'} bold style={styles.text} />
      <Text
        label={`You’ll need to enable your location \nin order to use UNI`}
        style={styles.textDesc}
      />
      <Button
        label="Allow Location"
        onPress={onSubmit}
        style={styles.btn}
        colors={[colors.blue01, colors.blue02]}
        angle={1}
      />
    </View>
  );
};

export default memo(Location);
