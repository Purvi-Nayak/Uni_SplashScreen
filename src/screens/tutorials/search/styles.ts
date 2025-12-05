import { StyleSheet } from 'react-native';

import { responsive } from '@utils';
import { colors } from '@assets';

const { height, width } = responsive;

const useStyles = () => {
  return StyleSheet.create({
    wrapper: {
      flex: 1,
      paddingHorizontal: width(5),
    },
    searchHeader: {
      marginVertical: height(2),
    },
    searchInput: {
      marginBottom: height(1),
    },
    resultsText: {
      fontSize: height(1.8),
      color: colors.gray,
      marginBottom: height(1),
    },
    filter: {
      flexDirection: 'row',
      columnGap: width(2),
      marginVertical: height(2),
      flexWrap: 'wrap',
      rowGap: height(1),
    },
    contentContainerStyle: {
      rowGap: height(2),
    },
  });
};

export { useStyles };
