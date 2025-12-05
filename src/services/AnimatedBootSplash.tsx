// import { useEffect } from 'react';
// import { View, Image, Platform } from 'react-native';
// import BootSplash from 'react-native-bootsplash';

// type Props = {
//   onAnimationEnd: () => void;
// };

// export const AnimatedBootSplash = ({ onAnimationEnd }: Props) => {
//   const { container, logo } = BootSplash.useHideAnimation({
//     manifest: require('../../assets/bootsplash/manifest.json'),
//     logo: require('../../assets/bootsplash/logo.png'),

//     statusBarTranslucent: true,
//     navigationBarTranslucent: true,

//     // 🚫 NO ANIMATION, directly call onAnimationEnd
//     animate: () => {
//       onAnimationEnd();
//     },
//   });

//   return (
//     <View {...container} style={[container.style]}>
//       <Image {...logo} style={logo.style} />
//     </View>
//   );
// };

import { responsive } from '@utils';
import { useState } from 'react';
import { Animated, Platform } from 'react-native';
import BootSplash from 'react-native-bootsplash';

const useNativeDriver = Platform.OS !== 'web';

type Props = {
  onAnimationEnd: () => void;
};

export const AnimatedBootSplash = ({ onAnimationEnd }: Props) => {
  console.log('AnimatedBootSplash rendered');
  const [opacity] = useState(() => new Animated.Value(1));
  const [translateY] = useState(() => new Animated.Value(0));

  const { container, logo /*, brand */ } = BootSplash.useHideAnimation({
    manifest: require('../../assets/bootsplash/manifest.json'),

    logo: require('../../assets/bootsplash/logo.png'),
    // darkLogo: require("../assets/bootsplash/dark-logo.png"),
    // brand: require("../assets/bootsplash/brand.png"),
    // darkBrand: require("../assets/bootsplash/dark-brand.png"),

    statusBarTranslucent: true,
    navigationBarTranslucent: true,

    animate: () => {
      const { height } = responsive;

      Animated.stagger(250, [
        Animated.spring(translateY, {
          useNativeDriver,
          toValue: -50,
        }),
        Animated.spring(translateY, {
          useNativeDriver,
          toValue: height(100),
        }),
      ]).start();

      Animated.timing(opacity, {
        useNativeDriver,
        toValue: 0,
        duration: 150,
        delay: 350,
      }).start(() => {
        onAnimationEnd();
      });
    },
  });

  return (
    <Animated.View {...container} style={[container.style, { opacity }]}>
      <Animated.Image
        {...logo}
        style={[logo.style, { transform: [{ translateY }] }]}
      />

      {/* <Animated.Image {...brand} style={[brand.style, { opacity }]} /> */}
    </Animated.View>
  );
};
