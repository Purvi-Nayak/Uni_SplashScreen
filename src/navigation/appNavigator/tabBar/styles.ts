import { StyleSheet } from 'react-native';
import { helpers, responsive } from '@utils';
import colors from 'src/assets/theme';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: colors.darkBlue,
    },
    wrapper: {
      flex: 1,
      height: height(10),
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: helpers.platform === 'ios' ? height(1) : 0,
    },
    label: {
      textTransform: 'capitalize',
      paddingHorizontal: width(1),
      marginVertical: height(0.5),
    },
  });
};

export default useStyles;
