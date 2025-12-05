import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: width(5),
      alignItems: 'center',
      justifyContent: 'center',
    },
    neverMissOutText: {
      fontSize: height(4.5),
      textAlign: 'center',
      color: colors.white,
    },
    itsAllThereText: {
      fontSize: height(4),
      textAlign: 'center',
      color: colors.secondary,
    },
    imageContainer: {
      marginVertical: height(3),
      gap: width(3),
      alignItems: 'center',
    },
    imageRow: {
      flexDirection: 'row',
      gap: width(3),
      justifyContent: 'center',
    },
    imageWrapper: {
      borderRadius: width(2.5),
      overflow: 'hidden',
      borderWidth: width(1.5),
      borderColor: colors.secondary,
    },
    imageWrapperRightTop: {
      borderRadius: width(2.5),
      overflow: 'hidden',
      borderWidth: width(1.5),
      borderColor: colors.secondary,
      transform: [{ rotate: '5.5deg' }],
    },
    imageWrapperRightBottom: {
      borderRadius: width(2.5),
      overflow: 'hidden',
      borderWidth: width(1.5),
      borderColor: colors.secondary,
      transform: [{ rotate: '5.5deg' }],
    },
    image: {
      width: width(38),
      height: width(38),
      resizeMode: 'cover',
    },
    button: {
      width: width(85),
    },
    poweredByText: {
      fontSize: height(1.8),
      marginTop: height(2),
    },
    logoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: height(1.8),
      gap: width(4),
    },
    divider: {
      width: width(0.3),
      height: height(3),
      backgroundColor: colors.gray,
    },
    andManyMoreText: {
      fontSize: height(1.8),
      textAlign: 'center',
    },
  });
};

export { useStyles };
