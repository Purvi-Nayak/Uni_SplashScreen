// types.ts
import { StyleProp, ViewStyle, TextStyle } from 'react-native';
import { ReactNode } from 'react';

interface DropdownItem {
  /** Optional canonical id (library prefers `id`) */
  id?: number | string;
  /** Optional legacy/value field */
  value?: number | string;
  /** Optional legacy/label field */
  label?: string;
  /** Optional library `name` field */
  name?: string;
  /** keep other custom keys */
  [key: string]: any;
}

interface DropdownProps {
  renderItem?: (item: DropdownItem) => ReactNode;
  data: DropdownItem[]; // items array
  placeholder?: string;
  value?: string | number | null; // current selected value/id
  onChange?: (item: DropdownItem) => void; // receives the original DropdownItem
  topLabel?: string;
  viewStyle?: StyleProp<ViewStyle>;
  position?: 'top' | 'bottom';
  error?: string;
  search?: boolean;
  disable?: boolean;
  onFocus?: () => void;
  /** optional override for dropdown maxHeight (in px) */
  maxHeight?: number;
}

export type { DropdownItem, DropdownProps };
