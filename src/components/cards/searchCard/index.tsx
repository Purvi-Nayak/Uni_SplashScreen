import { ImageBackground, Pressable, View } from 'react-native';
import React, { memo } from 'react';

import { colors, Icon } from '@assets';
import { Button, Filter, GradientChip, Text } from '@components';
import { responsive } from '@utils';

import { SearchCardProps } from './types';
import { useStyles } from './styles';

const SearchCard = ({ item, onPress }: SearchCardProps) => {
  const styles = useStyles();
  const { height, width } = responsive;

  const handleLike = () => {};

  return (
    <Pressable onPress={onPress} style={styles.wrapper}>
      <View style={styles.imageWrapper}>
        <ImageBackground
          source={{ uri: 'https://picsum.photos/200/300' }}
          style={styles.image}
          borderRadius={height(1.5)}
        >
          <Pressable onPress={handleLike}>
            <Icon.HeartLikeIcon height={height(3.5)} width={height(3.5)} />
          </Pressable>
        </ImageBackground>
        <View style={styles.flex}>
          <View style={[styles.shareWrapper, styles.flex]}>
            <View style={styles.flex}>
              <Text label="The Wharf DC" bold />
            </View>
            <Pressable style={styles.shareIcon}>
              <Icon.ShareArrowIcon />
            </Pressable>
          </View>
          <View style={styles.textRow}>
            <Icon.CalenderIcon height={height(2)} width={height(2)} />
            <Text label="Mon- Fri (11:00 AM – 4:30 PM)" />
          </View>
          <View style={styles.textRow}>
            <Icon.LocationIcon height={height(2)} width={height(2)} />
            <Text label="700 Independence Ave SW " />
          </View>
        </View>
      </View>

      <Text
        label="A classic escape in the heart of the city – the best places for a date night!"
        style={styles.desc}
      />
      <View style={[styles.shareWrapper, { marginTop: height(1.5) }]}>
        <GradientChip label="Social DNA Match: 92%" />
        <Filter label={'Waterfront'} />
        <View
          style={[
            styles.shareWrapper,
            { alignItems: 'flex-end', columnGap: width(0.5) },
          ]}
        >
          <Icon.StarIcon
            height={height(2.5)}
            width={height(2.5)}
            fill={colors.secondary}
          />
          <Text label="4.8" color={colors.secondary} semibold />
        </View>
      </View>
      <View style={[styles.shareWrapper, { marginTop: height(1.5) }]}>
        <Button style={styles.button} label="Get There" Icon={Icon.CarIcon} />
        <Filter
          label={'Book Reservations'}
          style={styles.chip}
          Icon={Icon.CirclesIcon}
        />
        <Filter label={'More Info'} style={styles.chip} Icon={Icon.InfoIcon} />
      </View>
    </Pressable>
  );
};

export default memo(SearchCard);
