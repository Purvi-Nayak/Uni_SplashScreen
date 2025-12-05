import { StyleSheet } from 'react-native';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;
  return StyleSheet.create({
    wrapper: {
      flex: 0,
      borderWidth: width(0.4),
      borderRadius: height(5),
      padding: height(1),
      paddingHorizontal: height(1.5),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      columnGap: width(2),
    },
    text: {
      fontSize: height(2),
    },
  });
};

export { useStyles };
