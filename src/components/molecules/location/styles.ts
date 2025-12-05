import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    container: {},
    image: {
      height: height(30),
      width: width(60),
      resizeMode: 'contain',
      alignSelf: 'center',
    },
    text: {
      textAlign: 'center',
      fontSize: height(3),
    },
    textDesc: {
      textAlign: 'center',
      fontSize: height(1.5),
      color: colors.gray9A,
      marginTop: height(1),
    },
    btn: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: height(15),
    },
  });
};

export { useStyles };
