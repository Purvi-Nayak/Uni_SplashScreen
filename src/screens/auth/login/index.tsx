import React from 'react';
import { View, Image, Pressable } from 'react-native';
import { Controller } from 'react-hook-form';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import {
  Button,
  ButtonV2,
  Container,
  Text,
  TextInput,
  TitleDesc,
  CountryPicker,
} from '@components';
import { colors, Icon, IMAGES } from '@assets';

import { responsive, routes, validationShema } from '@utils';
import { useStyles } from './styles';
import useLogin from './useLogin';

const Login = () => {
  const styles = useStyles();
  const { height } = responsive;
  const navigation = useNavigation<NavigationProp<any, any>>();

  const { handleSubmit, onSubmit, control, errors, setValue } = useLogin();

  const handleLogin = () => {
    const state = navigation.getState();
    const canGoBack = state.index > 0;

    if (canGoBack) {
      navigation.goBack();
    } else {
      navigation.navigate(routes.auth.createAccount);
    }
  };

  return (
    <Container header={false} keyboardAware>
      <View style={styles.wrapper}>
        <Image source={IMAGES.Logo} style={styles.image} />
        <TitleDesc
          title="Sign in"
          desc="Welcome back! Log in with your phone number, Apple ID, or Google."
        />
        <View style={styles.input}>
          <Controller
            control={control}
            name="mobileNo"
            rules={validationShema.mobileValidationRules}
            render={({ field: { onChange, onBlur, value } }) => (
              <CountryPicker
                mobilePlaceholder="Phone Number"
                mobileValue={value}
                onMobileChange={onChange}
                onCountryChange={country => {
                  setValue('countryCode', country?.code);
                }}
                onBlur={onBlur}
                mobileError={errors.mobileNo?.message}
                mobileTouched={!!errors.mobileNo}
                showMobileInput={true}
              />
            )}
          />
          <Controller
            control={control}
            name="password"
            rules={validationShema.loginValidationRules.password}
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  placeholder="Password"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  secureTextEntry
                  password
                  maxLength={8}
                />
              </>
            )}
          />
        </View>

        <View style={styles.btnWrapper}>
          <Pressable style={styles.btn}>
            <Text label="Forget Password?" />
          </Pressable>
          <Pressable style={styles.btn}>
            <Text label="Login with OTP?" />
          </Pressable>
        </View>

        <Button
          colors={[colors.blue01, colors.blue02]}
          angle={1}
          label="Next"
          onPress={handleSubmit(onSubmit)}
        />
        <ButtonV2
          style={styles.btn2}
          label="Apple"
          Icon={Icon.AppleIcon}
          iconHeight={height(2.5)}
          iconWidth={height(2.5)}
        />
        <ButtonV2
          style={styles.btn2}
          label="Goolgle"
          Icon={Icon.GoogleIcon}
          iconHeight={height(2.5)}
          iconWidth={height(2.5)}
        />

        <Pressable style={styles.loginText} onPress={handleLogin}>
          <Text label="Don't have an account?" style={styles.text} />
          <Text label="SignUp" style={styles.loginstyle} />
        </Pressable>
      </View>
    </Container>
  );
};

export default Login;
