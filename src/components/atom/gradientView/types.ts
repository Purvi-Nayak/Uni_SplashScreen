import { ViewStyle } from 'react-native';
import { LinearGradientProps } from 'react-native-svg';

interface GradientViewProps extends LinearGradientProps {
  style?: ViewStyle;
  colors?: string[];
  ref?: any;
}

export type { GradientViewProps };
