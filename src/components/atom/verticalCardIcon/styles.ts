import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;
  return StyleSheet.create({
    wrapper: {
      borderRadius: height(1.5),
      borderWidth: width(0.3),
      borderColor: colors.gray54,
      padding: height(1.5),
      columnGap: width(1),
      backgroundColor: colors.whiteOpactiy1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      fontSize: height(1.5),
      marginTop: height(1),
    },
  });
};

export { useStyles };
