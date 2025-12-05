import React from 'react';
import { View } from 'react-native';

import {
  Button,
  Container,
  Filter,
  FlatList,
  LookGoodCard,
  Text,
} from '@components';
import { colors, Icon } from '@assets';

import { constants, responsive } from '@utils';
import { useStyles } from './styles';

const HomeDetails = () => {
  const styles = useStyles();
  const { height } = responsive;

  const renderItem = ({ item, index }: any) => {
    return <LookGoodCard item={item} />;
  };

  return (
    <Container isHome positions={[1, 3]} keyboardAware>
      <View style={styles.wrapper}>
        <View style={styles.titleContainer}>
          <Text label="Capital One Arena" bold style={styles.label} />
          <View style={[styles.titleContainer, { columnGap: height(1) }]}>
            <View style={styles.shareIcon}>
              <Icon.HeartIcon />
            </View>
            <View style={styles.shareIcon}>
              <Icon.ShareArrowIcon />
            </View>
          </View>
        </View>
        <View style={[styles.titleContainer, styles.space]}>
          <View style={styles.textRow}>
            <Icon.LocationIcon
              height={height(2)}
              width={height(2)}
              fill={colors.secondary}
            />
            <Text label="700 Independence Ave SW" style={styles.medium} />
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text label="Vibe score" style={styles.medium} />
            <Text label="75%" style={styles.match} bold />
            <Text label="You'd Enjoy This" style={styles.small} />
          </View>
        </View>
        <Text label="Why They Hit" bold style={styles.mediumLarge} />
        <View style={styles.descWrapper}>
          <Text
            label="Capital One Arena is an indoor arena in Washington, D.C. Located in the Chinatown section of the larger Penn Quarter neighborhood, the arena sits atop the Gallery Place rapid transit station of the Washington Metro. "
            style={styles.medium}
          />
        </View>
        <View
          style={[
            styles.titleContainer,
            styles.space,
            { alignItems: 'center' },
          ]}
        >
          <Text label="What’s Coming" bold style={styles.medium2} />
          <Filter label={'VIP Event Spot'} Icon={Icon.CheckIcon} />
        </View>
        <Text label="Perks of Visiting" bold style={styles.visitingText} />
        <View style={styles.visitingWrapper}>
          <View style={styles.visitingItem}>
            {constants.visitingData.map(item => (
              <Filter
                key={item.id}
                label={item?.label}
                Icon={item?.Icon}
                style={styles.item}
              />
            ))}
          </View>
        </View>
        <Text label="Ratings" bold style={styles.visitingText} />
        <View style={styles.likeWrapper}>
          <View style={[styles.textRow, { alignItems: 'center' }]}>
            <View style={{ flex: 1 }}>
              <View style={[styles.textRow, { alignItems: 'center' }]}>
                <Icon.StarIcon
                  height={height(3)}
                  width={height(3)}
                  fill={colors.secondary}
                />
                <Text
                  label="4.8"
                  color={colors.secondary}
                  style={styles.mediumLarge}
                />
              </View>
              <Text label="From 288 reviews" style={styles.reviewText} />
            </View>
            <View style={[styles.textRow, { columnGap: height(3) }]}>
              <Icon.LikeThumbIcon />
              <Icon.DislikeThumbIcon />
            </View>
          </View>
        </View>
        <Text label="Don’t They Look Good" bold style={styles.visitingText} />
        <FlatList
          data={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
          renderItem={renderItem}
          horizontal
          contentContainerStyle={styles.contentContainerStyle}
        />

        <View style={styles.buttonsRow}>
          <Button label="Get There" Icon={Icon.CarIcon} style={styles.button} />
          <Filter
            label={'Save for Later'}
            style={styles.button}
            Icon={Icon.BookmarkIcon}
          />
        </View>
      </View>
    </Container>
  );
};

export default HomeDetails;
