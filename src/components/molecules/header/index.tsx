import { Image, View } from 'react-native';
import React, { memo } from 'react';

import { Icon } from '@assets';
import { Text } from '@components';
import { responsive } from '@utils';

import { useStyles } from './styles';
import { HeaderProps } from './types';

const Header = ({
  isEarth = false,
  isHome = false,
  location = 'Washington, DC, USA',
  title = 'Header',
}: HeaderProps) => {
  const styles = useStyles();
  const { height, width } = responsive;

  return (
    <View style={styles.wrapper}>
      <View style={{ flex: 1, paddingHorizontal: width(5) }}>
        {isHome ? (
          <View style={[styles.wrapper, { justifyContent: 'space-between' }]}>
            <View style={[styles.wrapper, { columnGap: height(0.5) }]}>
              <View style={styles.locationWrapper}>
                <Icon.LocationSendIcon
                  height={height(1.8)}
                  width={height(1.8)}
                />
                <Text label={location} style={styles.locationText} />
              </View>
              <View style={styles.iconWrapper}>
                <Icon.PlusIcon height={height(2)} width={height(2)} />
              </View>
              {isEarth && (
                <View style={styles.iconWrapper}>
                  <Icon.EarthIcon height={height(2)} width={height(2)} />
                </View>
              )}
            </View>
            <View style={styles.bellIcon}>
              <Icon.BellIcon height={height(2)} width={height(2)} />
            </View>
            <View>
              <Image
                source={{ uri: 'https://picsum.photos/200/300' }}
                style={styles.image}
                resizeMode="stretch"
              />
            </View>
          </View>
        ) : (
          <View style={[styles.wrapper, { justifyContent: 'space-between' }]}>
            <Text label={title} style={{ fontSize: height(2.5) }} bold />
            <View style={styles.friendsFinder}>
              <Text label="Friend Finder ❤️‍🔥" />
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default memo(Header);
