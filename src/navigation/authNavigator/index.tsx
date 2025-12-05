import React, { useMemo } from 'react';

import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';

import { routes } from '@utils';

import Login from '@screens/auth/login';
import VerifyOtp from '@screens/auth/verifyOtp';
import Registration from '@screens/auth/registration';
import CreateAccount from '@screens/auth/createAccount';
import GetStart from '@screens/auth/getStart';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import HomeTutorial from '@screens/tutorials/home';
import SearchTutorial from '@screens/tutorials/search';
import NeverMissOut from '@screens/auth/NeverMissOut';

const Stack = createNativeStackNavigator();

const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animation: 'slide_from_right',
};

const {
  login,
  verifyOtp,
  createAccount,
  getStart,
  register,
  homeTutorial,
  searchTutorial,
  neverMissOut,
} = routes.auth;

const AuthNavigator = () => {
  const status = useSelector((state: RootState) => state.isGetStart);

  const initialRouteName = useMemo(() => {
    return status?.getStart && status.from === 'createAccount'
      ? createAccount
      : status?.getStart && status.from === 'login'
      ? login
      : getStart;
  }, [status]);

  return (
    <Stack.Navigator
      screenOptions={screenOptions}
      initialRouteName={initialRouteName}
    >
      <Stack.Screen name={getStart} component={GetStart} />
      <Stack.Screen name={login} component={Login} />
      <Stack.Screen name={verifyOtp} component={VerifyOtp} />
      <Stack.Screen name={register} component={Registration} />
      <Stack.Screen name={createAccount} component={CreateAccount} />
      <Stack.Screen name={homeTutorial} component={HomeTutorial} />
      <Stack.Screen name={searchTutorial} component={SearchTutorial} />
      <Stack.Screen name={neverMissOut} component={NeverMissOut} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
