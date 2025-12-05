interface DropdownProps {
  renderItem?: any;
  data: any;
  placeholder: string;
  value: any;
  onChange: any;
  topLabel?: string;
  viewStyle?: object;
  position?: 'bottom' | 'top' | 'auto';
  error?: string;
  search?: boolean;
  disable?: boolean;
  onFocus?(): void;
}

export type { DropdownProps };
