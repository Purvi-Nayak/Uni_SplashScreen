import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      flex: 1,
      paddingHorizontal: width(5),
      paddingTop: height(3),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    descWrapper: {
      padding: height(3),
      backgroundColor: colors.whiteOpactiy1,
      borderWidth: width(0.3),
      borderColor: colors.skyBlueOpacity5,
      borderRadius: width(3),
      marginTop: height(2),
    },
    text: {
      marginTop: height(1),
      fontSize: height(1.6),
    },
    small: {
      fontSize: height(1.5),
      textAlign: 'center',
      color: colors.whiteOpactiy5,
    },
    card: {
      width: width(90),
      borderRadius: 20,
      paddingVertical: height(3),
      paddingHorizontal: width(5),
      backgroundColor: colors.cardBg || '#111827',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 5,
    },
    imageWrapper: {
      position: 'relative',
      marginBottom: height(2),
    },
    image: {
      width: width(30),
      height: width(30),
      borderRadius: width(5),
    },
    activeDot: {
      width: width(5),
      height: width(5),
      borderRadius: width(5),
      backgroundColor: colors.green,
      position: 'absolute',
      bottom: width(-1),
      right: width(-1),
      borderWidth: 2,
      borderColor: colors.white,
    },
    name: {
      fontSize: height(2.5),
      marginTop: height(-0.5),
      marginBottom: height(1),
    },
    dot: {
      marginTop: height(-1),
    },
    textRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: width(2),
      marginBottom: height(2),
    },
    scanButton: {
      backgroundColor: colors.white,
      padding: height(1.2),
      paddingHorizontal: width(5),
      borderRadius: height(5),
      flexDirection: 'row',
      alignItems: 'center',
      gap: width(1.5),
      marginTop: height(1),
    },
    scanText: {
      color: colors.black,
    },
    tabTitle: {
      fontSize: height(2.5),
      fontWeight: 'bold',
    },
    textLabel: {
      fontSize: height(2.5),
      textAlign: 'center',
      marginBottom: height(0.3),
    },
  });
};

export { useStyles };
