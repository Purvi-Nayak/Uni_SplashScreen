import { StatusBarProps } from 'react-native';

interface AppStatusBarProps extends StatusBarProps {
  backgroundColor?: string;
  absolute?: boolean;
  isHome?: boolean;
  isProfile?: boolean;
  formSheet?: boolean;
}

export type { AppStatusBarProps };
