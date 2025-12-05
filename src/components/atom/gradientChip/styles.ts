import { StyleSheet } from 'react-native';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;
  return StyleSheet.create({
    wrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: height(5),
      columnGap: width(2),
      flex: 0,
      height: height(3.5),
      width: width(42),
    },
    text: {
      fontSize: height(1.5),
    },
  });
};

export { useStyles };
