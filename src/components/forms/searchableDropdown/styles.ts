import { StyleSheet } from 'react-native';
import { colors, fonts } from '@assets';
import { responsive } from '@utils';

export const useStyles = () => {
  return StyleSheet.create({
    label: {
      fontSize: responsive.width(4),
      fontWeight: '500',
      marginBottom: responsive.height(0.5),
      color: colors.white,
    },
    suggestionContainer: {
      backgroundColor: colors.darkBlue,
      borderWidth: 1,
      borderColor: colors.gray,
      borderRadius: 8,
    },
    items: {
      padding: responsive.height(1.5),
      color: colors.white,
      fontSize: responsive.height(1.6),
    },
    errorText: {
      color: colors.red,
      fontSize: responsive.height(1.5),
      marginTop: responsive.height(0.5),
      textAlign: 'right',
    },
  });
};
