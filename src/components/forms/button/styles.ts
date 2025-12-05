import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { responsive } from '@utils';
import { colors } from '@assets';

const { height } = responsive;

const useStyles = (heights: number = height(6)) => {
  const { bottom } = useSafeAreaInsets();
  return StyleSheet.create({
    wrapper: {
      flex: 0,
      alignItems: 'center',
      height: heights,
      justifyContent: 'center',
      borderRadius: height(5),
    },
    label: {
      color: colors.white,
      fontSize: heights / 3,
      textTransform: 'capitalize',
    },
    labelWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: height(0.5),
    },
    bottom: {
      position: 'absolute',
      left: responsive.width(5),
      right: responsive.width(5),
      bottom: bottom + responsive.height(3),
    },
  });
};

export { useStyles };
