import { ViewStyle } from 'react-native';

export interface FilterChipItem {
  key?: string; // Optional key; if not provided, label-derived key will be used.
  label: string;
  Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface FilterChipsOnChangePayload {
  selectedKeys: string[]; // After change (0, 1, or many depending on mode)
  changedKey: string; // The key that was tapped
  isSelected: boolean; // True if it is selected AFTER the toggle
}

export interface FilterChipsProps {
  data: FilterChipItem[];
  multiSelection?: boolean;

  // Controlled selection props:
  selectedKey?: string; // Use when multiSelection = false
  selectedKeys?: string[]; // Use when multiSelection = true

  onChange?: (payload: FilterChipsOnChangePayload) => void;

  style?: ViewStyle; // Container style
  chipStyle?: ViewStyle; // Additional per-chip style overrides
}
