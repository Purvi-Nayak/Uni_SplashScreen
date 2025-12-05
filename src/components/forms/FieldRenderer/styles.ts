import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    fieldWrapper: {
      marginBottom: responsive.height(1.5),
    },
    label: {
      fontSize: responsive.width(4),
      marginBottom: responsive.height(0.5),
      color: colors.white,
    },
    errorText: {
      color: colors.red,
      fontSize: responsive.height(1.5),
      marginTop: responsive.height(0.5),
      textAlign: 'right',
    },
    imageWrapper: {
      width: responsive.height(20),
      height: responsive.height(20),
      borderRadius: responsive.height(20),
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: responsive.height(2),
    },
    image: {
      width: responsive.height(20),
      height: responsive.height(20),
      borderRadius: responsive.height(20),
      backgroundColor: colors.whiteOpactiy1,
    },
    edit: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      backgroundColor: colors.whiteOpactiy5,
      borderRadius: responsive.width(1),
      padding: responsive.width(1.5),
    },
    errorText2: {
      textAlign: 'center',
      color: colors.red,
      fontSize: responsive.height(1.5),
      marginTop: responsive.height(1),
    },
  });
};
