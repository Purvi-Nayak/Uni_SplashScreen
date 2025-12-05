import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const { height, width } = responsive;

const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: width(4),
    },
    title: {
      fontSize: height(3),
      color: colors.white,
      marginBottom: height(4),
      textAlign: 'center',
    },
  });
};

export { useStyles };
