import React, { useState, forwardRef, memo } from 'react';
import {
  TextInput,
  View,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { colors, Icon } from '@assets';
import { useStyle } from './style';
import { responsive } from '@utils';

// Type definitions
export interface CustomInputProps extends TextInputProps {
  preFixIcon?: React.ReactNode | boolean;
  containerStyle?: object;
  inputStyle?: object;
  iconContainerStyle?: object;
  error?: boolean;
  disabled?: boolean;
  focusOnAiIcon?: boolean;
  width?: string | number;
}

export interface CustomInputRef {
  focus: () => void;
  blur: () => void;
  clear: () => void;
  isFocused: () => boolean;
}

const CustomInput = forwardRef<CustomInputRef, CustomInputProps>(
  (
    {
      preFixIcon,
      containerStyle,
      inputStyle,
      iconContainerStyle,
      error = false,
      disabled = false,
      focusOnAiIcon = false,
      width,
      placeholder = 'Search...',
      placeholderTextColor = colors.gray,
      ...textInputProps
    },
    ref,
  ) => {
    const styles = useStyle();
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = React.useRef<TextInput>(null);
    const { height } = responsive;
    // Expose methods through ref
    React.useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      clear: () => inputRef.current?.clear(),
      isFocused: () => isFocused,
    }));

    // Handle focus events
    const handleFocus = (e: any) => {
      setIsFocused(true);
      textInputProps.onFocus?.(e);
    };

    const handleBlur = (e: any) => {
      setIsFocused(false);
      textInputProps.onBlur?.(e);
    };

    // Handle icon press - just focus input
    const handleIconPress = () => {
      inputRef.current?.focus();
    };

    // Icon logic based on requirements
    const getIconToDisplay = () => {
      // Priority 1: If preFixIcon={false}, no icon at all
      if (preFixIcon === false) {
        return null;
      }

      // Priority 2: If focused AND focusOnAiIcon=true, show FocusAiIcon
      if (isFocused && focusOnAiIcon) {
        return <Icon.FocusAiIcon width={height(4)} height={height(4)} />;
      }

      // Priority 3: If preFixIcon has custom icon, show custom icon
      if (preFixIcon && typeof preFixIcon !== 'boolean') {
        return preFixIcon;
      }

      // Priority 4: Default case - show SearchIcon
      return <Icon.SearchIcon width={height(2.6)} height={height(2.6)} />;
    };

    // Dynamic container style based on state
    const getContainerStyle = () => {
      return [
        styles.container,
        isFocused && styles.focusedContainer,
        error && styles.errorContainer,
        disabled && styles.disabledContainer,
        width && { width },
        containerStyle,
      ];
    };

    // Dynamic input style based on state
    const getInputStyle = () => {
      return [styles.input, disabled && styles.disabledInput, inputStyle];
    };

    const iconToDisplay = getIconToDisplay();

    return (
      <View style={getContainerStyle()}>
        {/* Prefix Icon - Only render if icon exists */}
        {iconToDisplay && (
          <TouchableOpacity
            style={[styles.iconContainer, iconContainerStyle]}
            onPress={handleIconPress}
            disabled={disabled}
            activeOpacity={0.7}
          >
            {iconToDisplay}
          </TouchableOpacity>
        )}

        {/* Text Input */}
        <TextInput
          ref={inputRef}
          style={getInputStyle()}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          onFocus={handleFocus}
          onBlur={handleBlur}
          editable={!disabled}
          {...textInputProps}
        />
      </View>
    );
  },
);

CustomInput.displayName = 'CustomInput';

export default memo(CustomInput);
