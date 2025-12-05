import React, { memo, useCallback, useState } from 'react';
import {
  View,
  TextInput as AppTextInput,
  TextInputProps as AppTextInputProps,
  TextStyle,
  TouchableOpacity,
} from 'react-native';

import { useStyles } from './styles';
import { colors, Icon as Icons } from '@assets';
import { Text } from '@components';
import { responsive } from '@utils';

interface TextInputProps extends AppTextInputProps {
  error?: string;
  mobileNumber?: boolean;
  password?: boolean; // New password prop
  setError?: (error: string) => void;
  style?: TextStyle;
  Icon?: any;
}

const TextInput = ({
  onChangeText,
  mobileNumber = false,
  password = false,
  error = '',
  setError,
  Icon,
  ...rest
}: TextInputProps) => {
  const styles = useStyles();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { width } = responsive;

  const handleTextChange = useCallback(
    (text: string) => {
      const regext = /^\s*\d*\s*$/;
      if (mobileNumber) {
        if (regext.test(text)) {
          onChangeText && onChangeText(text);
        }
      } else {
        onChangeText && onChangeText(text);
      }
      setError && setError('');
    },
    [mobileNumber, onChangeText, setError],
  );

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible(prev => !prev);
  }, []);

  const multilineStyles = rest?.multiline ? styles.multiline : {};

  const inputStyles = {
    ...styles.input,
    ...rest.style,
    color: rest.style?.color || colors.white,
    includeFontPadding: false,
    ...multilineStyles,
    ...(password && { paddingRight: 50 }), // Add right padding for eye icon
  };

  return (
    <>
      <View
        style={[
          styles.wrapper,
          { outlineColor: error ? colors.red : colors.skyBlueOpacity5 },
        ]}
      >
        {Icon && (
          <View style={{ paddingLeft: width(3) }}>
            <Icon width={width(5.5)} height={width(5.5)} />
          </View>
        )}

        <AppTextInput
          {...rest}
          placeholderTextColor={colors.gray54}
          onChangeText={handleTextChange}
          style={inputStyles}
          textAlignVertical={rest?.multiline ? 'top' : 'center'}
          numberOfLines={rest?.multiline ? 5 : 1}
          secureTextEntry={password && !isPasswordVisible}
        />

        {/* Eye icon for password fields */}
        {password && (
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={togglePasswordVisibility}
            activeOpacity={0.7}
          >
            {isPasswordVisible ? (
              <Icons.eyeIcon
                width={width(5.5)}
                height={width(5.5)}
                color={colors.gray54}
              />
            ) : (
              <Icons.eyeOffIcon
                width={width(5.5)}
                height={width(5.5)}
                color={colors.gray54}
              />
            )}
          </TouchableOpacity>
        )}
      </View>
      <Text label={error !== '' && error} style={styles.error} medium />
    </>
  );
};

export default memo(TextInput);
