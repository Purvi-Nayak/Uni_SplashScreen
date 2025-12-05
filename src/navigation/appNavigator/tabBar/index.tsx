import React, { memo } from 'react';
import { View, TouchableOpacity } from 'react-native';

import { colors, Icon } from '@assets';
import { responsive } from '@utils';

import useStyles from './styles';
import { Text } from '@components';

const TabBar = ({ state, descriptors, navigation }) => {
  const styles = useStyles();
  const { height } = responsive;

  return (
    <>
      <View style={styles.container}>
        {state.routes.map(
          (
            route: { key: string | number; name: string; params: any },
            index: React.Key | null | undefined,
          ) => {
            const { options } = descriptors[route.key];

            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            const Icons =
              index === 0
                ? Icon.HomeIcon
                : index === 1
                ? Icon.PlansIocn
                : index === 2
                ? Icon.FriendsIcon
                : index === 3
                ? Icon.RewardsIcon
                : index === 4
                ? Icon.SettingsIcon
                : undefined;

            return (
              <React.Fragment key={index}>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityState={isFocused ? { selected: true } : {}}
                  accessibilityLabel={options.tabBarAccessibilityLabel}
                  testID={options.tabBarTestID}
                  onPress={onPress}
                  onLongPress={onLongPress}
                  style={styles.wrapper}
                >
                  {Icons && (
                    <Icons
                      height={height(2.5)}
                      width={height(2.5)}
                      fill={isFocused ? colors.secondary : colors.gray}
                    />
                  )}
                  <Text
                    label={route?.name}
                    style={styles.label}
                    color={isFocused ? colors.secondary : colors.gray}
                  />
                </TouchableOpacity>
              </React.Fragment>
            );
          },
        )}
      </View>
    </>
  );
};

export default memo(TabBar);
