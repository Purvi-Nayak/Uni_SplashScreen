import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';

import { Button, ButtonV2, Container, Text } from '@components';
import { colors, Icon, IMAGES } from '@assets';

import { responsive, routes } from '@utils';
import { useStyles } from './styles';
import { setGetStartUser } from 'src/store/reducers/isGeStart';

const GetStart = () => {
  const styles = useStyles();
  const dispatch = useDispatch();
  const { height } = responsive;

  const navigation = useNavigation<NavigationProp<any, any>>();

  const handleStart = () => {
    dispatch(setGetStartUser({ getStart: true, from: 'createAccount' }));
    navigation.replace(routes.auth.createAccount);
  };

  const handleLogin = () => {
    dispatch(setGetStartUser({ getStart: true, from: 'login' }));
    navigation.replace(routes.auth.login);
  };

  return (
    <Container header={false} keyboardAware>
      <View style={styles.wrapper}>
        <Text label="You’re all set!" bold style={styles.title} />
        <Image source={IMAGES.Logo} style={styles.image} />
        <Text label="Tap through to learn the key areas." style={styles.text} />
        <Button
          colors={[colors.blue01, colors.blue02]}
          angle={1}
          label="Get Started"
          onPress={handleStart}
        />
        <ButtonV2
          style={styles.btn}
          label="Apple"
          Icon={Icon.AppleIcon}
          iconHeight={height(2.5)}
          iconWidth={height(2.5)}
        />
        <ButtonV2
          style={styles.btn}
          label="Goolgle"
          Icon={Icon.GoogleIcon}
          iconHeight={height(2.5)}
          iconWidth={height(2.5)}
        />
        <Pressable onPress={handleLogin} style={styles.loginText}>
          <Text label="Already have an account?" style={styles.text} />
          <Text label="Login" style={styles.login} />
        </Pressable>
      </View>
    </Container>
  );
};

export default GetStart;
