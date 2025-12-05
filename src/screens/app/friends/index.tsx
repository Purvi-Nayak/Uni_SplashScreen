import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';

import { Container, GradientText, ProfileHeader, Text } from '@components';
import { useStyles } from './styles';

import { Icon } from '@assets';
import { responsive } from '@utils';

const Friends = () => {
  const styles = useStyles();
  const { height } = responsive;

  return (
    <Container header={false}>
      <View style={styles.wrapper}>
        <ProfileHeader />
        <View style={[styles.descWrapper, { alignItems: 'center' }]}>
          <View style={styles.imageWrapper}>
            <Image
              source={{
                uri: 'https://picsum.photos/id/870/200/300?grayscale&blur=2',
              }}
              style={styles.image}
            />
            <View style={styles.activeDot} />
          </View>
          <Text label="Alex Lee" bold style={styles.name} />
          <View style={styles.textRow}>
            <Text label="22" />
            <Text label="•" />
            <Text label="Single" semibold />
            <Text label="•" />
            <Text label="♈ Aries" semibold />
          </View>
          <View style={styles.textRow}>
            <Text label="JMU Biology Major • Chicago" style={styles.small} />
          </View>
          <View style={styles.textRow}>
            <View>
              <Text label="1,524" bold style={styles.textLabel} />
              <Text label="Friends" style={styles.small} />
            </View>
            <View>
              <Text label="23" bold style={styles.textLabel} />
              <Text label="Events" style={styles.small} />
            </View>
            <View>
              <GradientText style={styles.tabTitle}>89%</GradientText>
              <Text label="Match" style={styles.small} />
            </View>
          </View>
          <TouchableOpacity style={styles.scanButton}>
            <Icon.QrCodeIcon height={height(2)} width={height(2)} />
            <Text label="Scan Me" bold style={styles.scanText} />
          </TouchableOpacity>
        </View>
        <View style={styles.descWrapper}>
          <Text label="I’m......" bold />
          <Text
            label="Living my best life, one coffee at a time ☕ Always down for spontaneous adventures and deep conversations about literally anything 🌟"
            style={styles.text}
          />
        </View>
      </View>
    </Container>
  );
};

export default Friends;
