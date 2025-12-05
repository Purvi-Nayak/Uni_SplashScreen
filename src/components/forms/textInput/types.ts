import { TextInputProps as AppTextInputProps, TextStyle } from 'react-native';

interface TextInputProps extends AppTextInputProps {
  style?: TextStyle;
}

export type { TextInputProps };
