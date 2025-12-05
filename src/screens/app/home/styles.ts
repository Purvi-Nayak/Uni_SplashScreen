import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const { height, width } = responsive;

const useStyles = () => {
  return StyleSheet.create({
    inputContainer: {
      paddingHorizontal: width(2),
      flexDirection: 'row',
      alignItems: 'center',
      gap: width(2),
      marginVertical: height(1.5),
    },
    customInput: {
      width: width(65),
    },
    searchButton: {
      width: width(30),
    },
    mapWrapper: {
      width: width(100),
      height: height(50),
      position: 'relative',
    },
    mapView: {
      width: width(100),
      height: height(64),
    },

    // Floating buttons over the map
    plusIcon: {
      width: width(6.5),
      height: width(6.5),
      position: 'absolute',
      right: width(3),
      bottom: width(20),
      borderRadius: width(6.5),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    minusIcon: {
      width: width(6.5),
      height: width(6.5),
      position: 'absolute',
      right: width(3),
      bottom: width(11),
      borderRadius: width(5),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    vibeIcon: {
      width: width(6.5),
      height: width(6.5),
      position: 'absolute',
      right: width(3),
      bottom: width(2),
      borderRadius: width(5),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    marker: {
      width: width(10),
      height: width(10),
      justifyContent: 'center',
      alignItems: 'center',
    },
    bottomSheetContainer: {
      paddingHorizontal: width(3),
    },
  });
};

export { useStyles };
