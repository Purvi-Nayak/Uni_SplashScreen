import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
    },
    chipBase: {
      marginRight: width(2),
      marginBottom: height(1),
    },
    unselectedChip: {
      backgroundColor: colors.whiteOpactiy1,
    },
    selectedChip: {
      backgroundColor: colors.secondary,
      borderRadius: height(5),
      borderWidth: width(0.2),
      borderColor: colors.gray54,
    },
  });
};

export { useStyles };
