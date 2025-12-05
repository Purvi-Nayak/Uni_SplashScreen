import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;
  return StyleSheet.create({
    imageWrapper: {
      flexDirection: 'row',
      columnGap: height(1),
    },
    image: {
      height: width(50),
      width: width(40),
      borderRadius: height(1.5),
      padding: height(0.5),
    },
  });
};

export { useStyles };
