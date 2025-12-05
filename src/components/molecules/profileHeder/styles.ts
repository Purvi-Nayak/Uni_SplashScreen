import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: colors.darkBlue,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    btn: {
      borderRadius: height(1.5),
      padding: height(1.5),
    },
    title: {
      fontSize: height(2.5),
    },
  });
};

export { useStyles };
