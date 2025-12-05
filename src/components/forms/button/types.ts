import { ViewStyle } from 'react-native';

interface ButtonProps {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
  colors?: string[];
  loader?: boolean;
  Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  angle?: number;
  isColorText?: boolean;
  isBottom?: boolean;
}

export type { ButtonProps };
