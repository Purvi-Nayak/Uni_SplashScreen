import { ViewStyle } from 'react-native';

interface VerticalCardIconProps {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
  loader?: boolean;
  Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
}

export type { VerticalCardIconProps };
