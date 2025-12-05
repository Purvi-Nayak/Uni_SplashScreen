import React, { memo } from 'react';
import DropShadow from 'react-native-drop-shadow';

interface CustomGlowProps {
  children: React.ReactNode;
  color: string;
  glow: 'low' | 'medium' | 'high';
  direction?: 'top' | 'bottom' | 'left' | 'right' | 'all';
}

const CustomGlow: React.FC<CustomGlowProps> = ({
  children,
  color,
  glow,
  direction = 'all',
}) => {
  const getGlowSettings = () => {
    switch (glow) {
      case 'low':
        return { shadowRadius: 15, shadowOpacity: 0.6 };
      case 'medium':
        return { shadowRadius: 25, shadowOpacity: 0.8 };
      case 'high':
        return { shadowRadius: 35, shadowOpacity: 1.0 };
    }
  };

  const { shadowRadius, shadowOpacity } = getGlowSettings();

  const getShadowOffset = () => {
    const offset = shadowRadius / 3;
    switch (direction) {
      case 'top':
        return { width: 0, height: -offset };
      case 'bottom':
        return { width: 0, height: offset };
      case 'left':
        return { width: -offset, height: 0 };
      case 'right':
        return { width: offset, height: 0 };
      case 'all':
      default:
        return { width: 0, height: 0 };
    }
  };

  return (
    <DropShadow
      style={{
        shadowColor: color,
        shadowOffset: getShadowOffset(),
        shadowOpacity: shadowOpacity,
        shadowRadius: shadowRadius,
      }}
    >
      {children}
    </DropShadow>
  );
};

export default memo(CustomGlow);
