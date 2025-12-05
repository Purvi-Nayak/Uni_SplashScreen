import { ViewStyle } from 'react-native';

interface FilterProps {
  label: string | any;
  Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  onPress?: () => void;
  style?: ViewStyle;
}

export type { FilterProps };
