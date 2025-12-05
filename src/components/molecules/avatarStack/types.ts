import { ImageSourcePropType, ViewStyle } from 'react-native';

export interface AvatarItem {
  id: string | number;
  uri?: string;
  source?: ImageSourcePropType;
  name?: string;
}

export interface AvatarStackProps {
  avatars: AvatarItem[];
  maxVisible?: number;
  style?: ViewStyle;
}
