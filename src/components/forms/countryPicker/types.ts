import { TextInputProps as RNTextInputProps } from 'react-native';

interface CountryItem {
  name: string;
  flag?: string;
  code: string;
}

interface CountryPickerProps {
  label?: string;
  placeholder?: string;
  countryError?: string | boolean | null;
  countryTouched?: boolean;
  mobileValue?: string;
  mobileError?: string | null;
  mobileTouched?: boolean;
  selectedCountryCode?: string;
  onCountryChange?: (country: CountryItem | null) => void;
  onMobileChange?: (text: string) => void;
  onBlur?: () => void;
  showMobileInput?: boolean;
  countryApiUrl?: string;
  editable?: boolean;
  mobilePlaceholder?: string;
  mobileKeyboardType?: 'phone-pad' | 'number-pad';
  testID?: string;
  error?: string;
  setError?: (error: string) => void;
  style?: any;
  Icon?: any;
}

export type { CountryPickerProps, CountryItem };