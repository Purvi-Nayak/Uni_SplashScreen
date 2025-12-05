import React from 'react';
import { View, Image, Pressable } from 'react-native';
import { Controller } from 'react-hook-form';

import { Button, Container, OtpBoxes, Text } from '@components';
import { colors, Icon, IMAGES } from '@assets';
import { validationShema } from '@utils';

import { useStyles } from './styles';
import useVerifyOtp from './useVerifyOtp';

const VerifyOtp = ({ route }: any) => {
  const styles = useStyles();

  const item = route?.params?.item;
  const code = route?.params?.code;

  const { control, handleSubmit, onSubmit, errors, handleBack } = useVerifyOtp(
    item,
    code,
  );

  return (
    <Container header={false} keyboardAware>
      <Pressable style={styles.back} onPress={handleBack}>
        <Icon.BackBrowserIcon fill={colors.white} />
      </Pressable>
      <View style={styles.wrapper}>
        <Image source={IMAGES.Logo} style={styles.image} />
        <Text label="Verification Code" bold style={styles.title} />
        <Text
          label={`We sent a verification code to your phone number `}
          style={styles.text}
        />
        <Text label={`${code} ${item}`} />
        <View style={styles.input}>
          <Controller
            control={control}
            name="otp"
            rules={validationShema.otpValidationRules}
            render={({ field: { onChange, onBlur } }) => (
              <>
                <OtpBoxes
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.otp?.message}
                />
              </>
            )}
          />
        </View>

        <Button
          colors={[colors.blue01, colors.blue02]}
          angle={1}
          label="Verify"
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </Container>
  );
};

export default VerifyOtp;
