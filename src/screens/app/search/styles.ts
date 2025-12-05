import { StyleSheet } from 'react-native';

import { responsive } from '@utils';

const { height, width } = responsive;

const useStyles = () => {
  return StyleSheet.create({
    wrapper: {
      flex: 1,
      paddingHorizontal: width(5),
    },
    filter: {
      flexDirection: 'row',
      columnGap: width(2),
      marginVertical: height(2),
    },
    contentContainerStyle: {
      rowGap: height(2),
    },
  });
};

export { useStyles };
