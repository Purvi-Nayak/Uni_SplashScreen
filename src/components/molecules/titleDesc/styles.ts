import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height } = responsive;

  return StyleSheet.create({
    wrapper: {
      marginVertical: height(1.5),
    },
    title: {
      fontSize: height(2.5),
      marginVertical: height(1),
    },
    text: {
      color: colors.whiteOpactiy5,
      marginBottom: height(0.2),
    },
  });
};

export { useStyles };
