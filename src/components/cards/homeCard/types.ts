import { AvatarItem } from 'src/components/molecules/avatarStack/types';

interface HomeCardProps {
  onPress?: () => void;
  title?: string;
  dateTime?: string;
  location?: string;
  avatars: AvatarItem[];
}

export type { HomeCardProps };
