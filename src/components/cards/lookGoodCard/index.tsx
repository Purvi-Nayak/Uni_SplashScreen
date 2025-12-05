import React, { memo } from 'react';
import { View, Text, ImageBackground, Pressable } from 'react-native';

import { Icon } from '@assets';
import { responsive } from '@utils';
import { useStyles } from './styles';

const LookGoodCard = () => {
  const styles = useStyles();
  const { height } = responsive;

  const handleLike = () => {
    // Handle like action
  };

  return (
    <ImageBackground
      source={{ uri: 'https://picsum.photos/200/300' }}
      style={styles.image}
      borderRadius={height(1.5)}
    >
      <Pressable onPress={handleLike}>
        <Icon.HeartLikeIcon height={height(3.5)} width={height(3.5)} />
      </Pressable>
    </ImageBackground>
  );
};

export default memo(LookGoodCard);
