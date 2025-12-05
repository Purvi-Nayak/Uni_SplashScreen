import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;
  return StyleSheet.create({
    wrapper: {
      padding: height(1.5),
      borderColor: colors.skyBlueOpacity5,
      borderWidth: width(0.3),
      borderRadius: height(1.5),
      backgroundColor: colors.blueOpacity1,
    },
    imageWrapper: {
      flexDirection: 'row',
      columnGap: height(1),
    },
    image: {
      height: width(20),
      width: width(20),
      borderRadius: height(1.5),
      padding: height(0.5),
    },
    textRow: {
      marginTop: height(1),
      flexDirection: 'row',
      columnGap: width(1),
      alignItems: 'center',
    },
    flex: {
      flex: 1,
    },
    desc: {
      marginTop: height(1.5),
    },
    shareWrapper: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: width(0.5),
    },
    shareIcon: {
      padding: height(1),
      backgroundColor: colors.whiteOpactiy1,
      borderRadius: height(5),
      // marginTop: height(-2.5),
    },
    chip: {
      borderColor: colors.white,
    },
    button: {
      width: width(22),
      height: height(3.6),
    },
  });
};

export { useStyles };
