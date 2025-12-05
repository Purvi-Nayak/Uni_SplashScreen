import { colors } from '@assets';
import { responsive } from '@utils';
import { StyleSheet } from 'react-native';

const { width, height } = responsive;

export const useStyle = () => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.whiteOpactiy1,
      borderWidth: 1,
      borderColor: colors.skyBlueOpacity5,
      borderRadius: width(2),
      paddingHorizontal: width(2.5),
      // paddingVertical: width(2.5),
      minHeight: height(5),
      marginBottom: height(1.5),
    },
    focusedContainer: {
      borderColor: colors.secondary,
      borderWidth: 2,
    },

    errorContainer: {
      borderColor: colors.red,
      borderWidth: 2,
    },

    disabledContainer: {
      backgroundColor: colors.lightGray,
      opacity: 0.6,
    },

    iconContainer: {
      marginRight: width(1.5),
      justifyContent: 'center',
      alignItems: 'center',
    },

    input: {
      flex: 1,
      width: '100%',
      color: colors.lightGray,
      padding: 0,
    },

    disabledInput: {
      color: colors.gray,
    },
  });
};
