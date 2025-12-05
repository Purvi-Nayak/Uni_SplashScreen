import { StyleSheet } from 'react-native';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    textWrapper: {
      flexDirection: 'row',
      columnGap: width(4),
    },
  });
};

export { useStyles };
