import { StyleSheet } from 'react-native';

import { responsive } from '@utils';
import { colors } from '@assets';

const { height, width } = responsive;

const useStyles = (heights: number = height(6)) => {
  return StyleSheet.create({
    wrapper: {
      flex: 0,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: height(5),
      flexDirection: 'row',
      columnGap: height(1),
      padding: height(1.8),
      backgroundColor: colors.whiteOpactiy1,
      borderColor: colors.skyBlueOpacity5,
      borderWidth: width(0.3),
    },
    label: {
      color: colors.white,
      fontSize: heights / 3,
      textTransform: 'capitalize',
    },
  });
};

export { useStyles };
