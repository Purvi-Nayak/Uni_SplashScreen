import { colors } from '@assets';
import { responsive } from '@utils';
import { StyleSheet } from 'react-native';

const { width } = responsive;

export const useStyles = () =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    avatarContainer: {
      overflow: 'hidden',
      width: width(7),
      height: width(7),
      borderRadius: width(10),
      borderWidth: width(0.5),
      borderColor: colors.blue,
    },
    countCircle: {
      width: width(7),
      height: width(7),
      borderRadius: width(10),
      backgroundColor: colors.blue,
      alignItems: 'center',
      justifyContent: 'center',
    },
    countText: {
      color: colors.white,
      fontSize: width(3.5),
    },
    avtarImage: {
      width: '100%',
      height: '100%',
      borderRadius: width(10),
    },
  });
