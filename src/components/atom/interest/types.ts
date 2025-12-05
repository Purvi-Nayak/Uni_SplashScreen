import { ViewStyle } from 'react-native';

interface InterestProps {
  label: string | any;
  Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  onPress?: () => void;
  style?: ViewStyle;
}

export type { InterestProps };
