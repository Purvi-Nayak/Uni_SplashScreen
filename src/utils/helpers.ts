import { PermissionsAndroid, Platform, StatusBarStyle } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
// import { hasDynamicIsland, hasNotch } from 'react-native-device-info';

const platform = Platform.OS;

interface StatusBarProps {
  light: StatusBarStyle;
  dark: StatusBarStyle;
}

const statusBarContent: StatusBarProps = {
  light: 'light-content',
  dark: 'dark-content',
};

const activeOpacity = 0.8;

// const hasNandDI = hasNotch() || hasDynamicIsland();

const WHITELIST = [
  'google.com',
  'airbnb.com',
  'github.com',
  'stackoverflow.com',
];

const isWhitelisted = (url: string) => {
  try {
    const hostname = url.replace(/^https?:\/\//, '').split('/')[0];
    return WHITELIST.some(domain => hostname.includes(domain));
  } catch {
    return false;
  }
};

const dateFormatter = (dateObject: Date) => {
  const day = String(dateObject.getDate()).padStart(2, '0');
  const month = String(dateObject.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const year = dateObject.getFullYear();
  return `${day}-${month}-${year}`;
};

const requestLocationPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      let granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        return true;
      } else if (granted === PermissionsAndroid.RESULTS.DENIED) {
        granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
      } else {
        return false;
      }
    } catch (err) {
      console.warn(err);
    }
  } else {
    Geolocation.requestAuthorization();
    return true;
  }
};

export default {
  platform,
  statusBarContent,
  activeOpacity,
  isWhitelisted,
  dateFormatter,
  // hasNandDI,
  requestLocationPermission,
};
