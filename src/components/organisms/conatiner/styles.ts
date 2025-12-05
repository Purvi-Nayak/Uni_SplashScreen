import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height } = responsive;

  return StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: colors.darkBlue,
    },

    keyboardAwareContainer: {
      flexGrow: 1,
      // paddingBottom: height(5),
    },
  });
};

export { useStyles };
