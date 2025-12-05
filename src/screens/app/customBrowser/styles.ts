import { StyleSheet } from 'react-native';
import { colors } from '@assets';
import { responsive } from '@utils';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.darkBlue,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: width(3),
      columnGap: width(2),
    },
    input: {
      flex: 1,
      backgroundColor: colors.gray54,
      borderRadius: width(2),
      paddingHorizontal: width(2),
    },
    controls: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      padding: height(1.5),
      paddingVertical: height(2),
      backgroundColor: colors.gray54,
    },
    tabBar: {
      flexDirection: 'row',
      backgroundColor: colors.darkBlue,
      paddingVertical: height(1),
    },
    tab: {
      paddingHorizontal: width(2),
      paddingVertical: height(0.5),
      marginHorizontal: width(2),
      borderRadius: width(1),
      backgroundColor: colors.gray54,
    },
    tabText: {
      maxWidth: width(25),
      fontSize: height(1.8),
    },
    historyContainer: {
      position: 'absolute',
      top: height(11),
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: colors.darkBlue,
      zIndex: 10,
    },
    historyItem: {
      paddingHorizontal: width(4),
      padding: width(3),
      borderBottomWidth: 1,
      borderBottomColor: colors.gray,
    },
  });
};

export default useStyles;
