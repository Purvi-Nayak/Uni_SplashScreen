import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    formContainer: {
      flex: 1,
      marginTop: responsive.height(3),
    },
    skipContainer: {
      marginTop: responsive.height(2),
    },
    skipButton: {
      padding: responsive.height(1.5),
    },
    skipText: {
      color: colors.gray,
      fontSize: responsive.width(4),
      textDecorationLine: 'underline',
    },
  });
};
