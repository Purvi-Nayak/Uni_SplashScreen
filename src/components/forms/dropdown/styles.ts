import { StyleSheet } from 'react-native';

import { responsive } from '@utils';
import { colors, fonts } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    dropdownContainer: {
      borderRadius: 6,
      shadowColor: colors.black,
      shadowRadius: 5,
      shadowOpacity: 0.2,
      shadowOffset: {
        width: 0,
        height: 3,
      },
      elevation: 5,
      height: height(26),
      backgroundColor: colors.darkBlue,
    },
    dropdownTextStyle: {
      fontSize: height(1.5),
      color: colors.white,
      fontFamily: fonts.semibold,
    },
    dropdown: {
      height: height(6),
      width: '100%',
      borderWidth: width(0.3),
      borderRadius: height(1),
      padding: width(5),
      backgroundColor: colors.whiteOpactiy1,
    },
    placeholderStyle: {
      fontFamily: fonts.regular,
      fontSize: height(1.8),
      color: colors.gray54,
    },
    selectedTextStyle: {
      fontFamily: fonts.semibold,
      fontSize: height(1.8),
      color: colors.white,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    topLabel: {
      fontSize: height(1.5),
      color: colors.gray,
      marginBottom: height(1),
      marginLeft: width(4),
    },
    error: {
      color: colors.red,
      marginTop: height(0.5),
      textAlign: 'right',
      fontSize: height(1.5),
    },
  });
};

export { useStyles };
