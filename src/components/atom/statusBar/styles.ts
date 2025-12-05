import { responsive } from '@utils';
import { StyleSheet } from 'react-native';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      width: width(130),
      marginLeft: width(-15),
      marginRight: width(-15),
      flex: 0,
    },
  });
};

export default useStyles;
