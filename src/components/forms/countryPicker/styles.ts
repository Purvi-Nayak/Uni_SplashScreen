import { StyleSheet } from 'react-native';
import { colors, fonts } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      borderRadius: height(1),
      outlineWidth: width(0.3),
      backgroundColor: colors.whiteOpactiy1,
      flexDirection: 'row',
      alignItems: 'center',
      position: 'relative',
    },
    input: {
      height: height(6),
      borderRadius: height(1),
      paddingHorizontal: width(3),
      fontFamily: fonts.regular,
      fontSize: height(2),
      textDecorationLine: 'none',
      flex: 1,
      paddingVertical: height(1.5),
      fontWeight: '400',
      color: colors.white,
    },
    error: {
      color: colors.red,
      marginTop: height(0.5),
      textAlign: 'right',
      fontSize: height(1.5),
    },

    countrySection: {
      flexDirection: 'row',
      alignItems: 'center',
      minWidth: width(18),
      maxWidth: width(30),
      paddingHorizontal: width(3),
      gap: width(1),
    },

    mobileSection: {
      flex: 1,
      borderLeftWidth: 1,
      borderLeftColor: colors.skyBlueOpacity5,
      paddingLeft: width(3),
    },

    countryText: {
      fontFamily: fonts.regular,
      fontSize: height(2),
      color: colors.white,
      fontWeight: '400',
    },

    placeholderText: {
      fontFamily: fonts.regular,
      fontSize: height(2),
      color: colors.gray54,
      fontWeight: '400',
    },

    dropdownIcon: {
      width: width(4),
      height: width(4),
      tintColor: colors.gray54,
    },

    modalContainer: {
      flex: 1,
      backgroundColor: colors.darkGray,
      paddingTop: height(2),
    },

    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: width(4),
      paddingBottom: height(2),
      gap: width(3),
    },

    backIcon: {
      width: height(3),
      height: height(3),
      tintColor: colors.white,
    },

    modalTitle: {
      flex: 1,
      fontFamily: fonts.bold,
      fontSize: height(2.2),
      color: colors.white,
      textAlign: 'center',
    },

    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: width(4),
      marginBottom: height(2),
      borderWidth: 1,
      borderColor: colors.skyBlueOpacity5,
      borderRadius: height(1),
      paddingHorizontal: width(3),
      backgroundColor: colors.whiteOpactiy1,
    },

    searchInput: {
      flex: 1,
      fontSize: height(2),
      fontFamily: fonts.regular,
      color: colors.white,
      paddingVertical: height(1.5),
    },

    clearIcon: {
      width: width(5),
      height: width(5),
      tintColor: colors.gray54,
    },

    modalContent: {
      flex: 1,
      paddingHorizontal: width(4),
    },

    countryItem: {
      paddingVertical: height(2),
      paddingHorizontal: width(3),
      marginVertical: height(0.5),
      borderRadius: height(1),
      backgroundColor: colors.whiteOpactiy1,
    },

    selectedCountryItem: {
      borderColor: colors.blue01,
      borderWidth: 1.5,
    },

    countryItemText: {
      color: colors.white,
      fontSize: height(2),
      fontFamily: fonts.regular,
    },

    // No Data
    noDataContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: height(5),
    },

    noDataText: {
      fontSize: height(2),
      fontFamily: fonts.regular,
      color: colors.gray54,
      textAlign: 'center',
    },

    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: height(5),
    },
  });
};

export { useStyles };
