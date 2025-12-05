import { Platform, StyleSheet } from 'react-native';

import { responsive } from '@utils';
import { colors } from '@assets';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    validWrapper: {
      flex: 0,
      borderRadius: height(2),
      paddingHorizontal: height(0.4),
      paddingVertical: height(0.4),
    },
    wrapper: {
      borderRadius: height(1),
      outlineWidth: width(0.3),
    },
    openWrapper: {
      borderColor: colors.gray54,
    },
    input: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: height(2),
      borderRadius: height(1),
      backgroundColor: colors.whiteOpactiy1,
      height: height(6),
    },
    iconsWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: width(4),
    },
    errorInput: {},
    closeWrapper: {},
    overlay: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    },
    list: {
      backgroundColor: colors.primary,
      marginHorizontal: width(12),
      paddingVertical: height(1.5),
      borderRadius: height(1),
      alignItems: 'center',
      marginTop: Platform.OS === 'ios' ? 0 : height(-4.5),
    },
    selectDate: {
      textAlign: 'center',
    },
    datePicker: {
      height: height(20),
      color: 'red',
    },
    button: {
      height: height(4.5),
      width: width(50),
      borderRadius: height(5),
    },
    error: {
      alignSelf: 'flex-end',
      fontSize: height(1.5),
      marginTop: height(0.5),
    },
  });
};

export default useStyles;
