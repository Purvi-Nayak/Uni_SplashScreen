import React, { memo, useEffect, useState } from 'react';
import { View, Modal, Pressable } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { GradientView, Text } from '@components';
import { Icon } from '@assets';
import { responsive } from '@utils';
import { CustomModalProps } from './type';
import { useStyles, modal } from './style';

const GradientModal = ({
  visible,
  onClose,
  textRef,
  buttonPosition,
  alpha = 0.85,
  title,
  descriptions,
  gradientColors = ['#427AE3', '#7336A9'],
  gradientStart = { x: 0.3, y: 0 },
  gradientEnd = { x: 0.7, y: 0.6 },
}: CustomModalProps) => {
  const styles = useStyles();
  const [calculatedPosition, setCalculatedPosition] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  // Calculate position when modal becomes visible and textRef is provided
  useEffect(() => {
    if (visible && textRef?.current && !buttonPosition) {
      textRef.current.measure((x, y, width, height, pageX, pageY) => {
        setCalculatedPosition({
          x: pageX,
          y: pageY,
          width,
          height,
        });
      });
    }
  }, [visible, textRef, buttonPosition]);

  const getModalPosition = () => {
    const position = buttonPosition || calculatedPosition;

    if (!position) {
      return {
        justifyContent: 'center' as const,
        alignItems: 'center' as const,
      };
    }

    const { x, y, width, height } = position;
    const cardWidth = modal.cardWidth;

    // Calculate dynamic height based on content
    const baseHeight = responsive.height(15);
    const descriptionHeight = descriptions.length * responsive.height(4);
    const cardHeight = baseHeight + descriptionHeight;

    const centerX = x + width / 2;
    const centerY = y + height / 2;
    let left = centerX - cardWidth / 2;
    let top = centerY - cardHeight / 2;

    // Adjust if card goes off screen with padding
    const padding = responsive.width(5);
    const safeAreaPadding = responsive.height(8);

    if (left < padding) left = padding;
    if (left + cardWidth > responsive.screenWidth - padding)
      left = responsive.screenWidth - cardWidth - padding;
    if (top < safeAreaPadding) top = safeAreaPadding;
    if (top + cardHeight > responsive.screenHeight - safeAreaPadding)
      top = responsive.screenHeight - cardHeight - safeAreaPadding;

    return {
      position: 'absolute' as const,
      top,
      left,
      width: cardWidth,
      minHeight: cardHeight,
    };
  };

  const modalStyle = getModalPosition();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent={false}
      presentationStyle="overFullScreen"
    >
      <Pressable style={styles.overlay}>
        <BlurView
          style={styles.blurView}
          blurType="dark"
          blurAmount={modal.blurAmount}
        />
        <View style={modalStyle}>
          <Pressable onPress={e => e.stopPropagation()}>
            <View style={[styles.card, { opacity: alpha }]}>
              <GradientView
                colors={gradientColors}
                style={styles.gradientContainer}
                start={gradientStart}
                end={gradientEnd}
              >
                <View style={styles.header}>
                  <Text label={title} style={styles.title} bold />
                  <Pressable onPress={onClose} style={styles.closeButton}>
                    <Icon.crossIcon
                      width={modal.iconSize}
                      height={modal.iconSize}
                    />
                  </Pressable>
                </View>

                <View>
                  {descriptions.map((description, index) => (
                    <Text
                      key={index}
                      label={description}
                      style={
                        index === descriptions.length - 1
                          ? { ...styles.description, ...styles.lastDescription }
                          : styles.description
                      }
                    />
                  ))}
                </View>
              </GradientView>
            </View>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
};

export default memo(GradientModal);
