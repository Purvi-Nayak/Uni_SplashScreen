import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      flex: 1,
      paddingHorizontal: width(5),
      marginTop: height(6),
    },
    title: {
      fontSize: height(5),
      textAlign: 'center',
    },
    text: {
      fontSize: height(1.5),
      color: colors.gray9A,
      textAlign: 'center',
      marginBottom: height(3),
    },
    image: {
      height: height(15),
      width: height(15),
      marginVertical: height(5),
      alignSelf: 'center',
    },
    btnWrapper: {
      flexDirection: 'row',
      gap: height(2),
      marginTop: height(3),
    },
    btn: {
      marginTop: height(2),
      borderRadius: height(5),
      borderColor: 'transparent',
    },
    loginText: {
      bottom: height(2),
      position: 'absolute',
      alignSelf: 'center',
      flexDirection: 'row',
      gap: width(1),
    },
    login: {
      color: colors.blue2B,
      fontSize: height(1.5),
      textDecorationLine: 'underline',
    },
  });
};

export { useStyles };
