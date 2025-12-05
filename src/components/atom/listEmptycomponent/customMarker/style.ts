import { responsive } from '@utils';
import { StyleSheet } from 'react-native';

export const useStyle = () => {
  const { height } = responsive;
  return StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    pinContainer: {
      // position: 'relative',
      alignItems: 'center',
      // justifyContent: 'flex-start',
      // zIndex: 1, // pin above the glow
    },
    // pin: {
    //   // position: 'absolute',
    //   // zIndex: 1,
    // },
    imageContainer: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2,
      overflow: 'hidden',
    },
  });
};
