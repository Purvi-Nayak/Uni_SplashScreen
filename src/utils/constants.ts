import { Icon } from '@assets';

const BASE_URL = 'http://192.168.0.39:4000/api/v1';
const IMAGE_URL = 'http://192.168.0.39:4000';
// const environment = __DEV__ ? 'development' : 'production';
// Update this before creating a release build for sharing
const environment = 'development';

const METHODS = {
  GET: 'get',
  POST: 'post',
  PUT: 'put',
  DELETE: 'delete',
  PATCH: 'patch',
};

const mapCustomStylingJSON = [
  {
    elementType: 'geometry',
    stylers: [{ color: '#1a2e40' }],
  },
  {
    elementType: 'labels.text.fill',
    stylers: [{ color: '#8ec3b9' }],
  },
  {
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#1a3646' }],
  },
  {
    featureType: 'administrative',
    elementType: 'geometry',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{ color: '#283d6a' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#6f9ba5' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#293b4c' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#212a37' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#9ca5b3' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#635b51' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#635b51' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#b0d5ce' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#2f3948' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#17263c' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#515c6d' }],
  },
];
const AHMEDABAD_COORDS = {
  latitude: 23.0249769,
  longitude: 72.5045738,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

const SearchFilterOptions = [
  {
    id: 1,
    label: 'Location',
    Icon: Icon.LocationIcon,
  },
  {
    id: 2,
    label: 'Price',
    Icon: Icon.PriceDollarIcon,
  },
  {
    id: 3,
    label: 'Highest Rated',
    Icon: Icon.StarIcon,
  },
];

const visitingData = [
  {
    id: 1,
    label: 'Wifi',
    Icon: Icon.WifiIcon,
  },

  {
    id: 3,
    label: 'Wheelchair access',
    Icon: Icon.WheelchairIcon,
  },
  {
    id: 4,
    label: 'Fitness center',
    Icon: Icon.GymIcon,
  },
  {
    id: 2,
    label: 'Parking',
    Icon: Icon.ParkingIcon,
  },
  {
    id: 5,
    label: 'Swimming pool',
    Icon: Icon.PoolIcon,
  },
  {
    id: 6,
    label: 'Restaurant',
    Icon: Icon.RestaurantIcon,
  },
  {
    id: 7,
    label: '24-hour front desk',
    Icon: Icon.DeskIcon,
  },
];

const constants = {
  METHODS,
  AHMEDABAD_COORDS,
  mapCustomStylingJSON,
  BASE_URL,
  SearchFilterOptions,
  visitingData,
  environment,
  IMAGE_URL,
};
export default constants;
