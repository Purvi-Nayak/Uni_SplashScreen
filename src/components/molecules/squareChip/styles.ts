import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

export const useStyles = () => {
  const { width, height } = responsive;

  return StyleSheet.create({
    container: {
      width: width(28),
      height: height(8),
      borderRadius: width(2),
      borderWidth: 1,
      borderColor: colors.gray54,
      alignItems: 'center',
      justifyContent: 'center',
      padding: height(1),
    },
    selectedContainer: {
      backgroundColor: colors.blue62,
    },
  });
};
