import { StyleSheet } from 'react-native';

import { responsive } from '@utils';
import { colors } from '@assets';

const { height, width } = responsive;

const useStyles = () => {
  return StyleSheet.create({
    wrapper: {
      flex: 1,
      paddingHorizontal: width(5),
      marginVertical: height(2),
    },
    label: {
      fontSize: height(3),
    },
    titleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    shareIcon: {
      padding: height(1),
      backgroundColor: colors.whiteOpactiy1,
      borderRadius: height(5),
    },
    textRow: {
      flexDirection: 'row',
      columnGap: width(1),
    },
    match: {
      fontSize: height(2.5),
      color: colors.secondary,
      marginVertical: height(0.3),
    },
    medium: {
      fontSize: height(1.5),
    },
    medium2: {
      fontSize: height(2),
    },
    small: {
      fontSize: height(1),
    },
    mediumLarge: {
      fontSize: height(2.5),
    },
    descWrapper: {
      padding: height(1),
      borderRadius: height(2),
      borderColor: colors.skyBlueOpacity5,
      borderWidth: width(0.3),
      marginVertical: height(1),
    },
    space: {
      marginTop: height(1),
    },
    visitingText: {
      fontSize: height(2),
      marginTop: height(1),
    },
    likeWrapper: {
      padding: height(2),
      borderRadius: height(2),
      borderColor: colors.skyBlueOpacity5,
      borderWidth: width(0.3),
      marginVertical: height(1),
    },
    visitingWrapper: {
      padding: height(1),
      borderRadius: height(2),
      borderColor: colors.skyBlueOpacity5,
      borderWidth: width(0.3),
      marginVertical: height(1),
      paddingTop: 0,
    },
    visitingItem: {
      flexDirection: 'row',
      columnGap: width(2),
      flexWrap: 'wrap',
    },
    item: {
      padding: height(1),
      borderColor: colors.whiteOpactiy5,
      marginTop: height(1),
    },
    reviewText: {
      fontSize: height(1.3),
      marginTop: height(1),
    },
    contentContainerStyle: {
      columnGap: height(1.5),
      marginTop: height(2),
    },
    buttonsRow: {
      flexDirection: 'row',
      columnGap: width(3),
      marginTop: height(2),
      height: height(4.5),
      justifyContent: 'center',
    },
    button: {
      height: height(4.5),
      width: width(30),
      justifyContent: 'center',
    },
  });
};

export { useStyles };
