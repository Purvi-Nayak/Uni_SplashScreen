import React, { useEffect, useRef } from 'react';
import { Image, View, Animated } from 'react-native';
import { Container, Text, Button, CustomGlow } from '@components';
import { useStyles } from './styles';
import { colors, Icon, IMAGES } from '@assets';

const NeverMissOut = () => {
  const styles = useStyles();

  // Animation refs
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const image1Opacity = useRef(new Animated.Value(0)).current;
  const image2Opacity = useRef(new Animated.Value(0)).current;
  const image3Opacity = useRef(new Animated.Value(0)).current;
  const image4Opacity = useRef(new Animated.Value(0)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;
  const footerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startAnimations = () => {
      // 1. First: Never Miss Out title (1.2s duration)
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }).start(() => {
        // 2. Second: "It's All There" subtitle (1s duration)
        Animated.timing(subtitleOpacity, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }).start(() => {
          // 3. Third: First image (top-left) (800ms duration)
          Animated.timing(image1Opacity, {
            toValue: 1,
            duration: 1200,
            useNativeDriver: true,
          }).start(() => {
            // 4. Fourth: Second image (top-right) (800ms duration)
            Animated.timing(image2Opacity, {
              toValue: 1,
              duration: 1200,
              useNativeDriver: true,
            }).start(() => {
              // 5. Fifth: Third image (bottom-left) (800ms duration)
              Animated.timing(image3Opacity, {
                toValue: 1,
                duration: 1200,
                useNativeDriver: true,
              }).start(() => {
                // 6. Sixth: Fourth image (bottom-right) (800ms duration)
                Animated.timing(image4Opacity, {
                  toValue: 1,
                  duration: 1200,
                  useNativeDriver: true,
                }).start(() => {
                  // 7. Seventh: Next button (1s duration)
                  Animated.timing(buttonOpacity, {
                    toValue: 1,
                    duration: 1200,
                    useNativeDriver: true,
                  }).start(() => {
                    // 8. Eighth: Footer with logos (1s duration)
                    Animated.timing(footerOpacity, {
                      toValue: 1,
                      duration: 1200,
                      useNativeDriver: true,
                    }).start();
                  });
                });
              });
            });
          });
        });
      });
    };

    // Start animations after component mounts
    const timer = setTimeout(startAnimations, 500);
    return () => clearTimeout(timer);
  }, [
    buttonOpacity,
    footerOpacity,
    image1Opacity,
    image2Opacity,
    image3Opacity,
    image4Opacity,
    subtitleOpacity,
    titleOpacity,
  ]);

  return (
    <Container header={false} positions={[3, 4, 5]}>
      <View style={styles.container}>
        {/* 1. Never Miss Out Title */}
        <Animated.View style={[{ opacity: titleOpacity }]}>
          <CustomGlow color={colors.glow} glow="high">
            <Icon.neverMissOutText color={colors.secondary} />
          </CustomGlow>
        </Animated.View>

        {/* 2. It's All There Subtitle */}
        <Animated.View style={[{ opacity: subtitleOpacity }]}>
          <Text label="It's All There" bold style={styles.itsAllThereText} />
        </Animated.View>

        {/* 3. Images Container - Each image animates individually */}
        <View style={styles.imageContainer}>
          <View style={styles.imageRow}>
            {/* First Image (Top-Left) */}
            <Animated.View
              style={[styles.imageWrapper, { opacity: image1Opacity }]}
            >
              <Image source={IMAGES.imageOne} style={styles.image} />
            </Animated.View>

            {/* Second Image (Top-Right) */}
            <Animated.View
              style={[styles.imageWrapperRightTop, { opacity: image2Opacity }]}
            >
              <Image source={IMAGES.imageTwo} style={styles.image} />
            </Animated.View>
          </View>

          <View style={styles.imageRow}>
            {/* Third Image (Bottom-Left) */}
            <Animated.View
              style={[styles.imageWrapper, { opacity: image3Opacity }]}
            >
              <Image source={IMAGES.imageThree} style={styles.image} />
            </Animated.View>

            {/* Fourth Image (Bottom-Right) */}
            <Animated.View
              style={[
                styles.imageWrapperRightBottom,
                { opacity: image4Opacity },
              ]}
            >
              <Image source={IMAGES.imageFour} style={styles.image} />
            </Animated.View>
          </View>
        </View>

        {/* 4. Next Button */}
        <Animated.View style={[{ opacity: buttonOpacity }]}>
          <Button
            style={styles.button}
            colors={[colors.blue01, colors.blue02]}
            angle={1}
            label="Next"
            onPress={() => {}}
          />
        </Animated.View>

        {/* 5. Footer Section */}
        <Animated.View style={[{ opacity: footerOpacity }]}>
          <Text
            semibold
            label="Powered by"
            color={colors.gray}
            style={styles.poweredByText}
          />

          <View style={styles.logoContainer}>
            <Icon.GoogleFullLogo />
            <View style={styles.divider} />
            <Icon.TicketmasterLogo />
            <View style={styles.divider} />
            <Icon.YelpLogo />
          </View>

          <Text
            semibold
            label="And Many More!"
            color={colors.gray}
            style={styles.andManyMoreText}
          />
        </Animated.View>
      </View>
    </Container>
  );
};

export default NeverMissOut;
