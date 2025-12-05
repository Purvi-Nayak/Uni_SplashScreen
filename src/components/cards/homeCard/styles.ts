import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;
  return StyleSheet.create({
    cardContainer: {
      padding: height(1.5),
      borderColor: colors.skyBlueOpacity5,
      borderWidth: width(0.3),
      borderRadius: height(1.5),
      backgroundColor: colors.blueOpacity1,
    },
    image: {
      height: height(20),
      width: '100%',
      borderRadius: height(1.5),
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: width(1.5),
    },
    titleText: {
      fontSize: height(3.5),
    },
    shareIcon: {
      height: height(3.5),
      width: height(3.5),
      backgroundColor: colors.whiteOpactiy1,
      borderRadius: height(3.5),
      justifyContent: 'center',
      alignItems: 'center',
    },
    descriptionRow: {
      gap: width(3.5),
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: width(1),
    },
    descriptionText: {
      color: colors.gray,
    },
    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: height(1),
    },
    button: {
      paddingVertical: height(1),
      paddingHorizontal: width(5),
      backgroundColor: colors.secondary,
      borderRadius: height(10),
    },
  });
};

export { useStyles };
