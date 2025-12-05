import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    imageWrapper: {
      width: height(12),
      height: height(12),
      borderRadius: height(12),
      alignItems: 'center',
      justifyContent: 'center',
      outlineWidth: width(0.5),
      outlineColor: colors.secondary,
      alignSelf: 'center',
    },
    image: {
      width: height(12),
      height: height(12),
      borderRadius: height(12),
    },
    edit: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      backgroundColor: colors.whiteOpactiy5,
      borderRadius: width(1),
      padding: width(1.5),
    },
    errorContainer: {
      marginTop: height(2),
    },
    error: {
      textAlign: 'center',
      color: colors.red,
      fontSize: height(1.5),
    },
  });
};

export { useStyles };
