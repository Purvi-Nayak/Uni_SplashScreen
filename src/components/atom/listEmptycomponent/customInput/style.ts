import { colors } from '@assets';
import { StyleSheet } from 'react-native';

export const useStyle = () => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.gray,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 8,
      minHeight: 50,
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
      marginRight: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },

    input: {
      flex: 1,
      fontSize: 16,
      color: colors.lightGray,
      padding: 0,
    },

    disabledInput: {
      color: colors.gray,
    },
  });
};
