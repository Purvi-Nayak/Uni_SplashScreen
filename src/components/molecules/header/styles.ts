import { StyleSheet } from 'react-native';

import { responsive } from '@utils';
import { colors } from '@assets';

const { height, width } = responsive;

const useStyles = () => {
  return StyleSheet.create({
    wrapper: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    locationWrapper: {
      alignItems: 'center',
      flexDirection: 'row',
      padding: height(1),
      borderRadius: height(5),
      backgroundColor: colors.darkGray,
      maxWidth: width(50),
    },
    locationText: {
      color: colors.lightGray,
      fontSize: height(1.8),
      marginLeft: height(0.5),
      maxWidth: width(40),
    },
    iconWrapper: {
      padding: height(0.8),
      backgroundColor: colors.darkGray,
    },
    bellIcon: {
      paddingLeft: height(3),
    },
    image: {
      height: height(4.5),
      width: height(4.5),
      borderRadius: height(4.5),
    },
    friendsFinder: {
      padding: height(0.8),
      paddingHorizontal: height(1.5),
      borderColor: colors.secondary,
      borderWidth: width(0.5),
      borderRadius: height(5),
    },
  });
};

export { useStyles };
