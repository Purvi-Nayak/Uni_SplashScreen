import { TextProps } from 'react-native';

interface GradientTextProps extends TextProps {
  colors?: string[];
  [x: string]: any;
  medium?: boolean;
  semibold?: boolean;
  bold?: boolean;
  children: string;
}

export type { GradientTextProps };
