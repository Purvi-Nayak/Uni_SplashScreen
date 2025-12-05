import { StyleSheet } from 'react-native';

import { colors, fonts } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: colors.gray54,
      borderRadius: width(2),
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: width(4),
      justifyContent: 'space-between',
    },
    input: {
      flex: 1,
      height: height(5),
      borderRadius: width(2),
      paddingHorizontal: width(3),
      fontFamily: fonts.regular,
      fontSize: height(1.8),
    },
  });
};

export { useStyles };
