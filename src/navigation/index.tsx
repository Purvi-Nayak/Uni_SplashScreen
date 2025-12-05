import React, { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AutocompleteDropdownContextProvider } from 'react-native-autocomplete-dropdown';

import AuthNavigator from './authNavigator';
import AppNavigator from './appNavigator';
import { useSelector } from 'react-redux';
import { RootState } from '@store';

const Navigation = () => {
  const { isOnboarding } = useSelector((state: RootState) => state.isGetStart);

  const backgroundColor = useMemo(() => {
    return '#FFFFFF';
  }, []);

  const wrapperStyles = {
    flex: 1,
    backgroundColor,
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <GestureHandlerRootView style={wrapperStyles}>
          <BottomSheetModalProvider>
            <AutocompleteDropdownContextProvider>
              {!isOnboarding ? <AuthNavigator /> : <AppNavigator />}
            </AutocompleteDropdownContextProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default Navigation;
