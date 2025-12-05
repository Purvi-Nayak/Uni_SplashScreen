import { ReactElement } from 'react';

interface ContainerProps {
  children: ReactElement | ReactElement[];
  title?: string;
  back?: boolean;
  onBack?: () => void;
  keyboardAware?: boolean;
  absolute?: boolean;
  positions?: number[];
  isHome?: boolean;
  header?: boolean;
}

export type { ContainerProps };
