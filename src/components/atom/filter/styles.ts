import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;
  return StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: height(5),
      borderWidth: width(0.2),
      borderColor: colors.gray54,
      padding: height(0.8),
      // columnGap: width(1),
      gap: width(1),
      backgroundColor: colors.whiteOpactiy1,
    },
    text: {
      fontSize: height(1.5),
    },
  });
};

export { useStyles };
