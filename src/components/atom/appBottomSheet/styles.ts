import { colors } from '@assets';
import { responsive } from '@utils';
import { StyleSheet } from 'react-native';

const { height } = responsive;

const useStyles = () => {
  return StyleSheet.create({
    renderBackdrop: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.3)',
    },
    backgroundStyle: {
      backgroundColor: colors.darkBlue,
    },
    handleStyle: {
      backgroundColor: colors.darkBlue,
      borderRadius: height(2),
    },
    handleIndicatorStyle: {
      backgroundColor: colors.darkGray,
      width: height(8),
    },
  });
};

export default useStyles;
