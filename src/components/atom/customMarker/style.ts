import { responsive } from '@utils';
import { StyleSheet } from 'react-native';

export const useStyle = () => {
  const { width, height } = responsive;
  return StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    pinContainer: {
      alignItems: 'center',
    },
    imageContainer: {
      overflow: 'hidden',
      position: 'absolute',
      zIndex: 2,
      borderRadius: width(100),
      width: height(2.3),
      height: height(2.3),
    },
    image: {
      borderRadius: width(100),
      overflow: 'hidden',
    },
  });
};
