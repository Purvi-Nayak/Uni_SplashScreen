import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    image: {
      height: responsive.height(15),
      width: responsive.height(15),
      marginBottom: responsive.height(5),
    },
    titleHeader: {
      fontSize: responsive.width(6),
    },
    categoryContainer: {
      marginBottom: responsive.height(2),
    },
    categoryList: {
      paddingHorizontal: responsive.width(1),
    },
    chipMargin: {
      marginLeft: responsive.width(2),
    },
    searchContainer: {
      marginBottom: responsive.height(2),
    },
    searchText: {
      color: colors.gray,
      fontSize: 16,
    },
    selectionCounterContainer: {
      alignItems: 'center',
      marginBottom: responsive.height(1),
    },
    selectionCounterText: {
      fontSize: 14,
      color: colors.gray54,
    },
    gridContainer: {
      flex: 1,
    },
    gridList: {
      paddingBottom: responsive.height(2),
    },
    row: {
      marginBottom: responsive.height(2),
      columnGap: responsive.width(2.5),
    },
    buttonContainer: {
      position: 'absolute',
      bottom: responsive.height(3),
      left: responsive.width(4),
      right: responsive.width(4),
      backgroundColor: colors.blue01,
      borderRadius: 25,
      paddingVertical: responsive.height(1.8),
      alignItems: 'center',
    },
    nextButton: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
  });
};
