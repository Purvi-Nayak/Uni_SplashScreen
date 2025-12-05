import { ViewStyle } from 'react-native';

interface ButtonV2Props {
  label?: string;
  onPress: () => void;
  style?: ViewStyle;
  loader?: boolean;
  Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  iconHeight?: number;
  iconWidth?: number;
}

export type { ButtonV2Props };
