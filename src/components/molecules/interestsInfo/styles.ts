import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    container: {
      flex: 1,
    },
    categoriesContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: height(1.2),
      marginVertical: height(3),
      backgroundColor: colors.whiteOpactiy1,
      padding: height(2),
      borderRadius: height(1.5),
      outlineColor: colors.skyBlueOpacity5,
      outlineWidth: width(0.3),
      justifyContent: 'center',
    },
    item: {
      outlineColor: colors.skyBlueOpacity5,
      outlineWidth: width(0.3),
      paddingHorizontal: width(3),
      width: width(25),
      alignItems: 'center',
      paddingVertical: height(1),
      justifyContent: 'center',
    },
    selectedItem: {
      backgroundColor: colors.blue62,
      outlineColor: colors.skyBlueOpacity5,
      outlineWidth: width(0.3),
      paddingHorizontal: width(3),
      width: width(25),
      alignItems: 'center',
      paddingVertical: height(1),
      justifyContent: 'center',
    },
    navigationContainer: {
      flexDirection: 'row',
      gap: width(3),
      paddingTop: height(2),
    },
    navigationButton: {
      flex: 1,
      paddingVertical: height(1.5),
      paddingHorizontal: width(4),
      borderRadius: height(3),
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: width(0.2),
    },
    backButton: {
      backgroundColor: 'transparent',
      borderColor: colors.gray54,
    },
    reselectButton: {
      backgroundColor: colors.whiteOpactiy1,
      borderColor: colors.gray54,
    },
    continueButton: {
      backgroundColor: colors.blue01,
      borderColor: colors.blue02,
    },
    buttonText: {
      fontSize: height(1.6),
      fontWeight: '500',
    },
    backButtonText: {
      color: colors.gray,
    },
    reselectButtonText: {
      color: colors.white,
    },
    continueButtonText: {
      color: colors.white,
    },
    selectionCounter: {
      alignSelf: 'center',
      marginBottom: height(2),
      paddingHorizontal: width(4),
      paddingVertical: height(0.8),
      backgroundColor: colors.whiteOpactiy1,
      borderRadius: height(2),
    },
    selectionCounterText: {
      color: colors.gray9A,
    },
    maxReachedText: {
      color: colors.red,
    },
    selectedSummaryContainer: {
      marginTop: height(2),
      padding: height(2),
      backgroundColor: colors.whiteOpactiy1,
      borderRadius: height(1.5),
    },
    summaryTitle: {
      fontSize: height(1.8),
      fontWeight: '600',
      color: colors.white,
      marginBottom: height(1),
    },
    summaryItem: {
      fontSize: height(1.5),
      color: colors.gray,
      marginBottom: height(0.5),
    },
  });
};

export { useStyles };
