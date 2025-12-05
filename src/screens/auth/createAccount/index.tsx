import React from 'react';
import { View, Image, Pressable } from 'react-native';
import { Controller } from 'react-hook-form';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import {
  Button,
  ButtonV2,
  Container,
  Text,
  CountryPicker,
  TitleDesc,
} from '@components';
import { colors, Icon, IMAGES } from '@assets';

import { responsive, routes, validationShema } from '@utils';
import { useStyles } from './styles';
import useCreateAccount from './useCreateAccount';

const CreateAccount = () => {
  const styles = useStyles();
  const { height } = responsive;
  const navigation = useNavigation<NavigationProp<any, any>>();

  const {
    handleSubmit,
    onSubmit,
    control,
    errors,
    selectedCountry,
    setSelectedCountry,
    loading,
  } = useCreateAccount();

  const handleLogin = () => {
    const state = navigation.getState();
    const canGoBack = state.index > 0;

    if (canGoBack) {
      navigation.goBack();
    } else {
      navigation.push(routes.auth.login);
    }
  };

  return (
    <Container header={false} keyboardAware>
      <View style={styles.wrapper}>
        <Image source={IMAGES.Logo} style={styles.image} />
        <TitleDesc
          title="Create Your Account"
          desc="To create an account, please enter your phone number or sign up with Apple ID or Google."
        />
        <View style={styles.input}>
          <Controller
            control={control}
            name="mobileNo"
            rules={validationShema.mobileValidationRules}
            render={({ field: { onChange, onBlur, value } }) => (
              <CountryPicker
                placeholder="Select Country"
                mobilePlaceholder="Phone Number"
                selectedCountryCode={selectedCountry?.code}
                onCountryChange={setSelectedCountry}
                mobileValue={value}
                onMobileChange={onChange}
                onBlur={onBlur}
                mobileError={errors.mobileNo?.message}
                mobileTouched={!!errors.mobileNo}
                showMobileInput={true}
                editable={true}
                mobileKeyboardType="phone-pad"
              />
            )}
          />
        </View>

        <Button
          colors={[colors.blue01, colors.blue02]}
          angle={1}
          label="Send OTP"
          onPress={handleSubmit(onSubmit)}
          loader={loading}
        />
        <Text
          label={`Authenticity is key on UNI, so we'll send you a verification code to your phone. By continuing, you agree to receive SMS messages for account verification and activity notifications.`}
          style={styles.text}
        />
        <Text
          style={styles.text}
          label={
            <>
              Message frequency varies by activity (no more than 5 messages per
              month). Message and data rates may apply. Opt out at any time. See
              UNI's Terms.{' '}
              <Text
                label={'Cookies Policy and Privacy Policy.'}
                style={styles.login}
              />
            </>
          }
        />

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text label="or" style={styles.textOr} />
          <View style={styles.divider} />
        </View>
        <ButtonV2
          style={styles.btn}
          label="Apple"
          Icon={Icon.AppleIcon}
          iconHeight={height(2.5)}
          iconWidth={height(2.5)}
          onPress={() => console.log('Apple sign up')}
        />
        <ButtonV2
          style={styles.btn}
          label="Google"
          Icon={Icon.GoogleIcon}
          iconHeight={height(2.5)}
          iconWidth={height(2.5)}
          onPress={() => console.log('Google sign up')}
        />

        <Pressable style={styles.loginText} onPress={handleLogin}>
          <Text label="Already have an account?" style={styles.bottomText} />
          <Text label="Login" style={styles.loginstyle} />
        </Pressable>
      </View>
    </Container>
  );
};

export default CreateAccount;
