import React, { memo } from 'react';
import { Image, Pressable, View, TouchableOpacity } from 'react-native';
import { HomeCardProps } from './types';
import { useStyles } from './styles';
import { AvatarStack, CustomGlow, Text } from '@components';
import { colors, Icon } from '@assets';
import { responsive } from '@utils';

const HomeCard = ({
  onPress,
  title,
  dateTime,
  location,
  avatars,
}: HomeCardProps) => {
  const styles = useStyles();
  const { width } = responsive;
  return (
    <Pressable onPress={onPress} style={styles.cardContainer}>
      <Image
        source={{ uri: 'https://picsum.photos/200/300' }}
        style={styles.image}
      />
      {title && (
        <View style={styles.titleRow}>
          <Text bold label={title} style={styles.titleText} />
          <Pressable style={styles.shareIcon}>
            <Icon.ShareArrowIcon />
          </Pressable>
        </View>
      )}
      {dateTime && (
        <View style={styles.descriptionRow}>
          <Icon.CalenderIcon
            width={width(4)}
            height={width(4)}
            color={colors.gray}
          />
          <Text label={dateTime} style={styles.descriptionText} />
        </View>
      )}
      {location && (
        <View style={styles.descriptionRow}>
          <Icon.LocationIcon
            width={width(4)}
            height={width(4)}
            color={colors.gray}
          />
          <Text label={location} style={styles.descriptionText} />
        </View>
      )}
      <View style={styles.buttonRow}>
        <AvatarStack maxVisible={3} avatars={avatars} />
        <CustomGlow color={colors.glow} glow="low" direction="all">
          <TouchableOpacity style={styles.button}>
            <Text label="RSVP Now" />
          </TouchableOpacity>
        </CustomGlow>
      </View>
    </Pressable>
  );
};

export default memo(HomeCard);
