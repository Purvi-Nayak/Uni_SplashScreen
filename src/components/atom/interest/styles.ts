import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;
  return StyleSheet.create({
    wrapper: {
      borderRadius: height(0.5),
      borderWidth: width(0.2),
      borderColor: colors.gray54,
      backgroundColor: colors.whiteOpactiy1,
    },
    text: {
      fontSize: height(1.5),
    },
  });
};

export { useStyles };
