import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    pinCodeContainerStyle: {
      width: height(6),
      height: height(6),
      borderRadius: height(1),
      borderWidth: width(0.3),
      borderColor: colors.secondary,
      backgroundColor: colors.skyBlueOpacity5,
      marginHorizontal: width(1),
      justifyContent: 'center',
      alignItems: 'center',
    },
    pinCodeTextStyle: {
      fontSize: height(2),
      color: colors.white,
    },
    focusedPinCodeContainerStyle: {
      borderColor: colors.secondary,
    },
    filledPinCodeContainerStyle: {
      borderColor: colors.gray54,
      backgroundColor: colors.darkGray,
    },
    resend: {
      textAlign: 'right',
      marginTop: height(1),
      fontSize: height(1.5),
    },
    error: {
      textAlign: 'right',
      fontSize: height(1.5),
      color: colors.red,
      marginTop: height(0.5),
    },
  });
};

export { useStyles };
