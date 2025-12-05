// import React, { memo, useMemo } from 'react';
// import { View } from 'react-native';
// import { useStyle } from './style';
// import { Icon } from '@assets';
// import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';
// import { responsive } from '@utils';

// interface CustomMarkerProps {
//   size: number;
//   color: string;
//   image?: any;
//   preventClipping?: boolean;
// }

// const CustomMarker: React.FC<CustomMarkerProps> = ({
//   size,
//   color,
//   image,
//   preventClipping = true,
// }) => {
//   const styles = useStyle();

//   // Base pin sizes
//   const pinWidth = size;
//   const pinHeight = size;
//   const circleSize = size * 0.6;
//   const innerRadius = circleSize / 2.5;

//   // Glow configuration
//   const spread = Math.max(10, Math.round(size * 0.6));
//   const centerOpacity = 0.65;
//   const midOpacity = 0.28;

//   // Total radius used by the glow graphic
//   const outerR = innerRadius + spread;
//   const glowPad = preventClipping ? spread : 0;

//   // Position calculations
//   const circleTop = size * 0.06;
//   const glowCenterX = glowPad + pinWidth / 2;
//   const glowCenterY = glowPad + circleTop + innerRadius;

//   // Bias for glow positioning
//   const biasY = -innerRadius * 0.25;
//   const biasX = 0;

//   // Unique gradient id
//   const gradId = useMemo(
//     () => `pinGlow_${Math.random().toString(36).slice(2)}`,
//     [],
//   );

//   // Container dimensions to prevent clipping
//   const containerWidth = preventClipping ? pinWidth + glowPad * 2 : pinWidth;
//   const containerHeight = preventClipping ? pinHeight + glowPad * 2 : pinHeight;
//   const { height, width } = responsive;

//   return (
//     <View
//       style={[
//         styles.container,
//         {
//           width: containerWidth,
//           height: containerHeight,
//           overflow: preventClipping ? 'visible' : 'hidden',
//           padding: preventClipping ? glowPad : 0,
//           alignItems: 'center',
//           justifyContent: 'center',
//         },
//       ]}
//     >
//       <Svg
//         pointerEvents="none"
//         width={outerR * 2}
//         height={outerR * 2}
//         style={{
//           position: 'absolute',
//           left: glowCenterX - outerR + biasX,
//           top: glowCenterY - outerR + biasY,
//           zIndex: 0,
//         }}
//       >
//         <Defs>
//           <RadialGradient id={gradId} cx="50%" cy="50%" r="50%">
//             <Stop offset="0%" stopColor={color} stopOpacity={centerOpacity} />
//             <Stop offset="50%" stopColor={color} stopOpacity={midOpacity} />
//             <Stop offset="100%" stopColor={color} stopOpacity={0} />
//           </RadialGradient>
//         </Defs>
//         <Circle cx={outerR} cy={outerR} r={outerR} fill={`url(#${gradId})`} />
//       </Svg>

//       {/* Pin Container */}
//       <View
//         style={[
//           styles.pinContainer,
//           {
//             // width: pinWidth,
//             // height: pinHeight,
//             overflow: 'visible',
//           },
//         ]}
//       >
//         {/* Pin SVG */}
//         <Icon.PinIcon
//           // width={pinWidth}
//           // height={pinHeight}
//           width={height(4)}
//           height={height(4)}
//           color={color}
//           // style={styles.pin}
//         />

//         {/* SVG Image Container */}
//         <View
//           style={[
//             styles.imageContainer,
// {
//   width: height(2.3),
//   height: height(2.3),
//   borderRadius: height(2.3),
//   top: size * 0.08,
// },
//           ]}
//         >
//           {image}
//         </View>
//       </View>
//     </View>
//   );
// };

// export default memo(CustomMarker);

import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import { useStyle } from './style';
import { Icon } from '@assets';
import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';
import { responsive } from '@utils';

interface CustomMarkerProps {
  size: number;
  color: string;
  image?: any;
  preventClipping?: boolean;
}

const CustomMarker: React.FC<CustomMarkerProps> = ({
  size,
  color,
  image,
  preventClipping = true,
}) => {
  const styles = useStyle();

  // Previously: 0.8 (20% smaller). Increase by 15% => 0.8 * 1.15 = 0.92
  const GLOW_SCALE = 0.9;

  // Base pin sizes
  const pinWidth = size;
  const pinHeight = size;
  const circleSize = size * 0.6;
  const innerRadius = circleSize / 2.5;

  // Glow configuration
  const spread = Math.max(10, Math.round(size * 0.6));
  const centerOpacity = 0.65;
  const midOpacity = 0.28;

  // Total radius used by the glow graphic (before scaling)
  const outerR = innerRadius + spread;

  // Padding to avoid clipping inside MapView marker snapshot
  const rawPad = preventClipping ? spread : 0;

  // Apply the new scale to glow radius and padding
  const effectiveOuterR = outerR * GLOW_SCALE;
  const pad = preventClipping ? Math.round(rawPad * GLOW_SCALE) : 0;

  // Position calculations
  const circleTop = size * 0.06;
  const glowCenterX = pad + pinWidth / 2;
  const glowCenterY = pad + circleTop + innerRadius;

  // Bias for glow positioning
  const biasY = -innerRadius * 0.25;
  const biasX = 0;

  // Unique gradient id
  const gradId = useMemo(
    () => `pinGlow_${Math.random().toString(36).slice(2)}`,
    [],
  );

  // Container dimensions with scaled padding
  const containerWidth = pinWidth + pad * 2;
  const containerHeight = pinHeight + pad * 2;
  const { height, width } = responsive;

  return (
    <View
      style={[
        styles.container,
        {
          width: containerWidth,
          height: containerHeight,
          overflow: 'visible',
          // padding: preventClipping ? pad : 0,
          alignItems: 'center',
          justifyContent: 'center',
        },
      ]}
    >
      {/* Glow behind everything (scaled to 0.92 of original) */}
      <Svg
        pointerEvents="none"
        width={effectiveOuterR * 2}
        height={effectiveOuterR * 2}
        style={{
          position: 'absolute',
          left: glowCenterX - effectiveOuterR + biasX,
          top: glowCenterY - effectiveOuterR + biasY,
          zIndex: 0,
        }}
      >
        <Defs>
          <RadialGradient id={gradId} cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={color} stopOpacity={centerOpacity} />
            <Stop offset="50%" stopColor={color} stopOpacity={midOpacity} />
            <Stop offset="100%" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle
          cx={effectiveOuterR}
          cy={effectiveOuterR}
          r={effectiveOuterR}
          fill={`url(#${gradId})`}
        />
      </Svg>

      {/* Pin Container */}
      <View style={styles.pinContainer}>
        {/* Pin SVG (keeping your responsive sizing) */}
        <Icon.PinIcon width={height(3.8)} height={height(3.8)} color={color} />

        {/* SVG Image Container */}
        <View
          style={[
            styles.imageContainer,
            {
              width: height(2.3),
              height: height(2.3),
              borderRadius: height(2.3),
              top: size * 0.08,
            },
          ]}
        >
          {image}
        </View>
      </View>
    </View>
  );
};

export default memo(CustomMarker);
