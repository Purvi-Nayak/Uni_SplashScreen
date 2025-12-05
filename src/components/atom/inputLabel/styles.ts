import { responsive } from '@utils';
import { StyleSheet } from 'react-native';

const useStyles = () => {
  const { height } = responsive;
  return StyleSheet.create({
    label: {
      textTransform: 'capitalize',
      fontSize: height(1.8),
    },
  });
};

export { useStyles };
