import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const { height, width } = responsive;

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      paddingVertical: height(2),
    },

    // Header with back and skip
    header: {
      flexDirection: 'column',
      gap: width(2),
    },
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    backIcon: {
      width: width(6.5),
      height: width(6.5),
      borderRadius: width(2),
      backgroundColor: colors.whiteOpactiy1,
      alignItems: 'center',
      justifyContent: 'center',
    },

    skipText: {
      fontSize: height(2.2),
      color: colors.gray,
      textDecorationColor: colors.gray,
      textDecorationLine: 'underline',
    },

    // Progress Bar Styles
    progressBarContainer: {
      height: height(1),
      position: 'relative',
      justifyContent: 'center',
    },

    progressBarBg: {
      width: '100%',
      height: height(0.5),
      backgroundColor: colors.gray54,
      borderRadius: height(2),
    },

    progressBarFill: {
      position: 'absolute',
      height: height(0.5),
      backgroundColor: colors.blue3E,
      borderRadius: height(0.25),
    },

    // Content Styles
    contentContainer: {
      flex: 1,
    },
  });
};
