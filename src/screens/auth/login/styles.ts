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
    image: {
      height: height(15),
      width: height(15),
      marginBottom: height(5),
    },
    input: {
      marginBottom: height(1.5),
    },
    text: {
      color: colors.gray9A,
    },
    dividerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: height(2.5),
    },
    divider: {
      flex: 1,
      height: 1,
      backgroundColor: '#374151',
    },
    textOr: {
      color: colors.whiteOpactiy5,
      marginHorizontal: width(3),
    },
    btnWrapper: {
      flexDirection: 'row',
      gap: height(2),
    },
    btn: {
      flex: 1,
      marginBottom: height(2),
      borderRadius: height(1),
      borderColor: 'transparent',
      paddingVertical: height(1),
      alignItems: 'center',
      backgroundColor: colors.whiteOpactiy1,
    },
    btn2: {
      marginTop: height(2),
      borderRadius: height(5),
      borderColor: 'transparent',
    },
    loginText: {
      alignSelf: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: width(1),
      marginTop: height(3),
    },
    login: {
      color: colors.blue2B,
      fontSize: height(1.2),
      textDecorationLine: 'underline',
    },
    loginstyle: {
      color: colors.blue2B,
      textDecorationLine: 'underline',
    },
  });
};

export { useStyles };
