import { useTheme } from '@react-navigation/native';
import { StyleSheet } from 'react-native';
import { responsive } from '@utils';

const useStyles = () => {
  const { colors }: any = useTheme();
  const { height } = responsive;

  return StyleSheet.create({
    wrapper: {
      backgroundColor: colors.lightPink,
      paddingVertical: height(5),
      borderRadius: height(0.7),
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: responsive.width(5),
    },
  });
};

export default useStyles;
