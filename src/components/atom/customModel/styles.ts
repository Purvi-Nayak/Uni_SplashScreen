import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { width } = responsive;

  return StyleSheet.create({
    blurView: {
      backgroundColor: colors.transparent,
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContainer: {
      width: '80%',
      backgroundColor: colors.modelBG,
      borderRadius: width(3),
      padding: width(4),
    },
    closeButton: {
      alignSelf: 'flex-end',
      padding: width(1.5),
      borderColor: colors.white,
      borderWidth: width(0.25),
      backgroundColor: colors.whiteOpactiy1,
      borderRadius: width(1),
    },
  });
};

export { useStyles };
