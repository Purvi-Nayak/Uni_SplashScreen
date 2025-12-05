import { responsive } from '@utils';
import { useState, useEffect } from 'react';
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

  // ⭐ THIS IS THE IMPORTANT PART
  useEffect(() => {
    setTimeout(() => {
      BootSplash.hide({ fade: true });
    }, 150);
  }, []);

  const { container, logo } = BootSplash.useHideAnimation({
    manifest: require('../../assets/bootsplash/manifest.json'),
    logo: require('../../assets/bootsplash/logo.png'),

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
    </Animated.View>
  );
};

// import * as React from 'react';
// import { useEffect } from 'react';
// import Animated, {
//   useSharedValue,
//   useAnimatedStyle,
//   withTiming,
//   withSequence,
//   withSpring,
//   withDelay,
//   runOnJS,
//   Easing,
// } from 'react-native-reanimated';
// import BootSplash from 'react-native-bootsplash';

// type Props = {
//   onAnimationEnd: () => void;
// };

// export const AnimatedBootSplash = ({ onAnimationEnd }: Props) => {
//   const opacity = useSharedValue(1);
//   const scale = useSharedValue(1);
//   const translateY = useSharedValue(0);
//   const rotation = useSharedValue(0);

//   const { container, logo } = BootSplash.useHideAnimation({
//     manifest: require('../../assets/bootsplash/manifest.json'),
//     logo: require('../../assets/bootsplash/logo.png'),
//     statusBarTranslucent: true,
//     navigationBarTranslucent: true,
//     animate: () => {
//       // your animation logic remains the same...
//       scale.value = withSequence(
//         withSpring(1.1, { damping: 8, stiffness: 100 }),
//         withSpring(0.95, { damping: 8, stiffness: 100 }),
//         withSpring(1.05, { damping: 8, stiffness: 100 }),
//       );

//       rotation.value = withSequence(
//         withTiming(10, { duration: 300 }),
//         withTiming(-5, { duration: 200 }),
//         withTiming(0, { duration: 200 }),
//       );

//       translateY.value = withSequence(
//         withDelay(100, withSpring(-30)),
//         withDelay(200, withSpring(20)),
//         withDelay(300, withTiming(0)),
//       );

//       opacity.value = withDelay(800, withTiming(0, { duration: 600 }));
//       scale.value = withDelay(800, withTiming(0.8, { duration: 600 }));

//       setTimeout(() => runOnJS(onAnimationEnd)(), 1500);
//     },
//   });

//   useEffect(() => {
//     // 🔥 THIS IS THE IMPORTANT MISSING STEP
//     // Calling BootSplash.hide() will trigger the animate callback provided above.
//     BootSplash.hide({ fade: true });
//   }, []);

//   const animatedLogoStyle = useAnimatedStyle(() => ({
//     opacity: opacity.value,
//     transform: [
//       { scale: scale.value },
//       { translateY: translateY.value },
//       { rotate: `${rotation.value}deg` },
//     ],
//   }));

//   const animatedContainerStyle = useAnimatedStyle(() => ({
//     opacity: opacity.value,
//   }));

//   return (
//     <Animated.View
//       {...container}
//       style={[container.style, animatedContainerStyle]}
//     >
//       <Animated.Image {...logo} style={[logo.style, animatedLogoStyle]} />
//     </Animated.View>
//   );
// };
