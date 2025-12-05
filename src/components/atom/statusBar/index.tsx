import React, { memo, useMemo } from 'react';
import { View, StatusBar as AppStatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/native';

import { helpers } from '@utils';
import { colors } from '@assets';

import useStyles from './styles';
import { AppStatusBarProps } from './types';

const StatusBar = ({
  backgroundColor = 'transparent',
  absolute,
  ...props
}: AppStatusBarProps) => {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  const isFocused = useIsFocused();

  const heights = useMemo(() => {
    return absolute
      ? 0
      : helpers.platform === 'ios'
      ? insets.top
      : AppStatusBar.currentHeight;
  }, [absolute]);

  return (
    <View
      style={{
        backgroundColor,
        paddingTop: heights,
        ...styles.wrapper,
      }}
    >
      {isFocused && (
        <AppStatusBar
          translucent
          backgroundColor={colors.transparent}
          barStyle={helpers.statusBarContent.light}
          {...props}
        />
      )}
    </View>
  );
};

export default memo(StatusBar);
