import { StyleSheet } from 'react-native';
import { responsive } from '@utils';
import { colors } from '@assets';

const { height, width } = responsive;
const modal = {
  cardWidth: width(75),
  padding: width(5),
  borderRadius: width(4),
  iconSize: width(4),
  closeButtonSize: width(8),
  blurAmount: 2,
};

const useStyles = () =>
  StyleSheet.create({
    overlay: {
      flex: 1,
    },
    blurView: {
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
    },
    overlayPressable: {},
    card: {
      width: '100%',
      minHeight: height(20),
      borderRadius: modal.borderRadius,
      overflow: 'hidden',
    },
    gradientContainer: {
      paddingHorizontal: modal.padding,
      paddingVertical: height(2),
      minHeight: height(15), // Minimum height
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: height(1),
    },
    title: {
      fontSize: width(5.0),
      color: colors.white,
      lineHeight: width(5.5),
      paddingLeft: width(1),

      flex: 1,
    },
    closeButton: {
      width: width(3),
      height: width(3),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: modal.borderRadius,
    },

    description: {
      fontSize: width(3.8),
      color: colors.white,
      lineHeight: width(5),
      paddingRight: width(2),
    },
    lastDescription: {
      marginBottom: 0,
    },
  });
export { modal, useStyles };
