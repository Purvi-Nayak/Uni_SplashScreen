import React, { memo } from 'react';
import { View, Image } from 'react-native';
import { AvatarStackProps } from './types';
import { useStyles } from './styles';
import { Text } from '@components';
import { responsive } from '@utils';

const AvatarStack: React.FC<AvatarStackProps> = ({
  avatars,
  maxVisible = 3,
  style,
}) => {
  const styles = useStyles();
  const { width } = responsive;
  const visible = avatars.slice(0, maxVisible);
  const remaining = Math.max(0, avatars.length - maxVisible);

  return (
    <View style={[styles.row, style]}>
      {visible.map((item, index) => {
        const imageSource =
          item.source ?? (item.uri ? { uri: item.uri } : undefined);
        return (
          <View
            key={item.id}
            accessible
            accessibilityRole="image"
            accessibilityLabel={
              item.name ? `Profile: ${item.name}` : 'Profile image'
            }
            style={[
              styles.avatarContainer,
              {
                marginLeft: index === 0 ? 0 : -width(1.8),
                zIndex: index + 1,
              },
            ]}
          >
            {imageSource && (
              <Image
                source={imageSource}
                resizeMode="cover"
                style={styles.avtarImage}
              />
            )}
          </View>
        );
      })}

      {remaining > 0 && (
        <View
          accessible
          accessibilityLabel={`${remaining} more`}
          style={[
            styles.countCircle,
            {
              marginLeft: visible.length === 0 ? 0 : -width(1.8),
              zIndex: visible.length + 2,
            },
          ]}
        >
          <Text semibold style={styles.countText} label={`+${remaining}`} />
        </View>
      )}
    </View>
  );
};

export default memo(AvatarStack);
