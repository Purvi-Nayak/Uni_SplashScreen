import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      flex: 1,
      paddingHorizontal: width(5),
      marginTop: height(5),
    },
    back: {
      paddingHorizontal: width(5),
      marginTop: height(2.5),
    },
    image: {
      height: height(15),
      width: height(15),
      marginBottom: height(5),
    },
    title: {
      fontSize: height(2.5),
      marginVertical: height(1),
    },
    text: {
      color: colors.whiteOpactiy5,
      marginBottom: height(0.2),
    },
    input: {
      marginBottom: height(3),
      marginTop: height(1.5),
    },
    textWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });
};

export { useStyles };
