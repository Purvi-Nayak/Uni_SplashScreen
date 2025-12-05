import { StyleSheet } from 'react-native';

import { colors, fonts } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      borderRadius: height(1),
      outlineWidth: width(0.3),
      backgroundColor: colors.whiteOpactiy1,
      flexDirection: 'row',
      alignItems: 'center',
      position: 'relative',
    },
    input: {
      height: height(6),
      borderRadius: height(1),
      paddingHorizontal: width(3),
      fontFamily: fonts.regular,
      fontSize: height(2),
      textDecorationLine: 'none',
      flex: 1,
      paddingVertical: height(1.5),
      fontWeight: '400',
    },
    error: {
      color: colors.red,
      marginTop: height(0.5),
      textAlign: 'right',
      fontSize: height(1.5),
    },
    multiline: {
      minHeight: height(14),
      paddingTop: height(2),
      paddingBottom: height(2),
    },
    eyeIcon: {
      position: 'absolute',
      right: width(1.5),
      padding: width(1),
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};

export { useStyles };
