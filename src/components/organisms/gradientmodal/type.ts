// export interface ButtonPosition {
//   x: number;
//   y: number;
//   width: number;
//   height: number;
// }

// export interface CustomModalProps {
//   visible: boolean;
//   onClose: () => void;
//   buttonPosition?: ButtonPosition;
//   children?: React.ReactNode;
//   alpha?: number;
// }
// export interface CustomModalProps {
//   visible: boolean;
//   onClose: () => void;
//   buttonPosition?: {
//     x: number;
//     y: number;
//     width: number;
//     height: number;
//   };
//   alpha?: number;
//   title: string;
//   descriptions: string[];
// }
import { RefObject } from 'react';
import { Text } from 'react-native';

export interface CustomModalProps {
  visible: boolean;
  onClose: () => void;
  textRef?: RefObject<Text | null>; // Add textRef prop
  buttonPosition?: {
    x: number;
    y: number;
    width: number;
    height: number;
  } | null;
  alpha?: number;
  title: string;
  descriptions: string[];
  gradientColors?: string[]; // Add gradient colors prop
  gradientStart?: { x: number; y: number }; // Add gradient start prop
  gradientEnd?: { x: number; y: number };
}
