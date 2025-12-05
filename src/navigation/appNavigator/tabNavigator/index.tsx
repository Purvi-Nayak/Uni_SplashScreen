import React from 'react';
import {
  createBottomTabNavigator,
  BottomTabNavigationOptions,
  BottomTabBarProps,
} from '@react-navigation/bottom-tabs';

import TabBar from '../tabBar';
import { routes } from '@utils';

import Home from '@screens/app/home';
import Plans from '@screens/app/plans';
import Friends from '@screens/app/friends';
import Rewards from '@screens/app/rewards';
import Settings from '@screens/app/settings';

const Tab = createBottomTabNavigator();

const screenOptions: BottomTabNavigationOptions = {
  headerShown: false,
};

const { home, plans, friends, rewards, settings } = routes.app;

const TabNavigator = () => {
  const tabBar = (props: BottomTabBarProps) => <TabBar {...props} />;

  return (
    <Tab.Navigator
      screenOptions={screenOptions}
      initialRouteName={home}
      tabBar={tabBar}
    >
      <Tab.Screen name={home} component={Home} />
      <Tab.Screen name={plans} component={Plans} />
      <Tab.Screen name={friends} component={Friends} />
      <Tab.Screen name={rewards} component={Rewards} />
      <Tab.Screen name={settings} component={Settings} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
