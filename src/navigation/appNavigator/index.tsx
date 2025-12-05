import React from 'react';

import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';

import TabNavigator from './tabNavigator';
import { routes } from '@utils';

import Search from '@screens/app/search';
import CustomBrowser from '@screens/app/customBrowser';
import HomeDetails from '@screens/app/home/homeDetails';

const Stack = createNativeStackNavigator();

const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animation: 'slide_from_right',
};

const { tabRoot, customBrowser, search, homeDetails } = routes.app;

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={screenOptions} initialRouteName={tabRoot}>
      <Stack.Screen name={tabRoot} component={TabNavigator} />
      <Stack.Screen name={customBrowser} component={CustomBrowser} />
      <Stack.Screen name={search} component={Search} />
      <Stack.Screen name={homeDetails} component={HomeDetails} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
