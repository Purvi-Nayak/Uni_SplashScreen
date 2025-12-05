import { colors } from '@assets';
import { responsive } from '@utils';
import { StyleSheet } from 'react-native';

const useStyles = () => {
  const { height, width } = responsive;

  return StyleSheet.create({
    wrapper: {
      flex: 1,
      backgroundColor: colors.darkBlue,
    },
    shadowTop: {
      position: 'absolute',
      top: height(-35),
      width: width(150),
      height: width(150),
    },
    shadowLightTop: {
      position: 'absolute',
      top: height(-30),
      width: width(150),
      height: width(150),
    },
    shadow: {
      position: 'absolute',
      left: width(-40),
      top: height(20),
      width: width(130),
      height: width(130),
    },
    shadowLight: {
      position: 'absolute',
      left: width(-40),
      top: height(30),
      width: width(130),
      height: width(130),
    },
    shadowLightMiddleLeft: {
      position: 'absolute',
      left: width(-40),
      top: height(15),
      width: width(130),
      height: width(130),
    },
    shadowLightMiddleLeftDown: {
      position: 'absolute',
      left: width(-40),
      top: height(30),
      width: width(130),
      height: width(130),
    },
    shadowLightMiddleRight: {
      position: 'absolute',
      top: height(45),
      width: width(100),
      height: width(100),
      right: width(-30),
    },
    shadowDarkBottomRight: {
      position: 'absolute',
      width: width(100),
      height: width(100),
      right: width(-30),
      bottom: height(-25),
    },
  });
};

export default useStyles;
