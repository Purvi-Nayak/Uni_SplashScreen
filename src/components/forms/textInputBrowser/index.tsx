import React, { memo, useCallback } from 'react';
import {
  View,
  TextInput as AppTextInput,
  TextInputProps as AppTextInputProps,
  TextStyle,
  Pressable,
} from 'react-native';

import { colors, Icon } from '@assets';
import { responsive } from '@utils';
import { useStyles } from './styles';

interface TextInputProps extends AppTextInputProps {
  error?: string;
  mobileNumber?: boolean;
  setError?: (error: string) => void;
  style?: TextStyle;
  hanldeRefresh?: () => void;
}

const TextInputBrowser = ({
  onChangeText,
  mobileNumber = false,
  hanldeRefresh,
  ...rest
}: TextInputProps) => {
  const styles = useStyles();

  const handleTextChange = useCallback((text: string) => {
    const regext = /^\s*\d*\s*$/;
    if (mobileNumber) {
      if (regext.test(text)) {
        onChangeText && onChangeText(text);
      }
    } else {
      onChangeText && onChangeText(text);
    }
  }, []);

  const inputtyles = {
    ...styles.input,
    ...rest.style,
    color: rest.style?.color || colors.white,
    includeFontPadding: false,
  };

  const { height } = responsive;

  const hanldeClear = () => {
    onChangeText && onChangeText('');
  };

  return (
    <>
      <View style={styles.wrapper}>
        <Pressable onPress={hanldeClear}>
          <Icon.PlusIcon
            height={height(2)}
            width={height(2)}
            style={{ transform: [{ rotate: '45deg' }] }}
          />
        </Pressable>
        <AppTextInput
          {...rest}
          placeholderTextColor={colors.gray54}
          onChangeText={handleTextChange}
          style={inputtyles}
        />
        <Pressable onPress={hanldeRefresh}>
          <Icon.RefreshIcon height={height(2)} width={height(2)} />
        </Pressable>
      </View>
    </>
  );
};

export default memo(TextInputBrowser);
