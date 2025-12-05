import React, { useState, useEffect, memo } from 'react';
import { View } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';

import { Text } from '@components';
import { colors } from '@assets';
import { useStyles } from './styles';

interface OtpBoxesProps {
  onChangeText?: (text: string) => void;
  onBlur?: () => void;
  error?: string;
}

const OtpBoxes = ({ onChangeText, onBlur, error }: OtpBoxesProps) => {
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    let interval: any;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const styles = useStyles();

  return (
    <View style={{}}>
      <OtpInput
        numberOfDigits={6}
        focusColor={colors.secondary}
        onTextChange={text => {
          onChangeText?.(text);
        }}
        onFilled={onBlur}
        theme={{
          pinCodeContainerStyle: styles.pinCodeContainerStyle,
          pinCodeTextStyle: styles.pinCodeTextStyle,
          focusedPinCodeContainerStyle: styles.focusedPinCodeContainerStyle,
          filledPinCodeContainerStyle: styles.filledPinCodeContainerStyle,
        }}
      />

      {error && <Text label={error || 'Invalid OTP'} style={styles.error} />}

      <Text
        label={
          timer > 0
            ? `Resend OTP in 00:${timer < 10 ? `0${timer}` : timer}`
            : 'Resend OTP'
        }
        style={styles.resend}
      />
    </View>
  );
};

export default memo(OtpBoxes);
