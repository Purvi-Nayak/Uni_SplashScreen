import { View } from 'react-native';
import React, { memo } from 'react';
import { ButtonV2, Text } from '@components';
import { useStyles } from './styles';
import { Icon } from '@assets';

const ProfileHeader = () => {
  const styles = useStyles();

  const handleBack = () => {};

  const handleShare = () => {};

  return (
    <View style={styles.header}>
      <ButtonV2
        Icon={Icon.BackBrowserIcon}
        style={styles.btn}
        onPress={handleBack}
      />
      <Text label="Profile" bold style={styles.title} />
      <ButtonV2
        Icon={Icon.ShareArrowIcon}
        style={styles.btn}
        onPress={handleShare}
      />
    </View>
  );
};

export default memo(ProfileHeader);
