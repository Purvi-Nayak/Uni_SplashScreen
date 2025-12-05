import { ReactNode } from 'react';
import { TextProps, TextStyle } from 'react-native';

interface AppTextProps extends TextProps {
  label: string | ReactNode;
  medium?: boolean;
  semibold?: boolean;
  bold?: boolean;
  style?: TextStyle;
  color?: string;
}

export type { AppTextProps };
