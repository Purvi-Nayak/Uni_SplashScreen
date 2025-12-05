import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChangeEvent } from 'react';

export type FieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'password'
  | 'confirmPassword'
  | 'mobileNumber'
  | 'countryPicker'
  | 'dob'
  | 'dropdown'
  | 'imagePicker'
  | 'majorSelector'
  | 'extraCurricularSelector'
  | 'button'
  | 'buttonV2'
  | 'categorySelector';

export interface FieldOption {
  id?: string | number;
  label?: string;
  title?: string;
  value: string;
}

export interface FieldConfig {
  name: string;
  label?: string;
  type: FieldType;
  icons?: any;
  placeholder?: string;
  required?: boolean;
  value?: any;
  handleChange?: (e: string | ChangeEvent<any> | any) => void;
  handleBlur?: () => void;
  error?: string;

  // Additional props
  options?: FieldOption[];
  maxLength?: number;
  multiline?: boolean;
  numberOfLines?: number;
  disable?: boolean;

  // CountryPicker specific props
  showMobileInput?: boolean;
  countryApiUrl?: string;
  mobilePlaceholder?: string;

  // Dropdown specific props
  search?: boolean;
  position?: 'top' | 'bottom';
  viewStyle?: any;
  renderItem?: (item: any) => React.ReactNode;

  // Major/ExtraCurricular selector props
  maxSelection?: number;
  availableOptions?: string[];
  categoriesData?: any[];

  // Button specific props
  buttonProps?: {
    label: string;
    onPress?: () => void;
    variant?: 'primary' | 'secondary';
    colors?: string[];
  };
}

export interface FieldRendererProps {
  fields: FieldConfig[];
  submitButtonText?: string;
  onSubmit?: () => void;
  navigation?: NativeStackNavigationProp<any>;
}
