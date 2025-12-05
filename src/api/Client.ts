import { constants } from '@utils';
import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { Alert } from 'react-native';
import { store } from '../store';

const api = axios.create({
  baseURL: constants.BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const state = store.getState();
    const token = state.isGetStart?.token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
      config.headers['Content-Type'] = 'multipart/form-data';
    }

    return config;
  },
  error => Promise.reject(error),
);

api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response?.data;
  },
  error => {
    const status = error?.response?.status;
    const errorData = error?.response?.data;

    if (status >= 400 && status < 410) {
      Alert.alert(errorData?.message || 'Client Error');
    } else {
      Alert.alert('Something went wrong');
    }

    return error;
  },
);

interface ClientParams {
  method?: string;
  url: string;
  data?: any;
  headers?: Record<string, string>;
  requiresAuth?: boolean;
  isFormData?: boolean;
  [key: string]: any;
}

const client = ({
  method = 'get',
  url,
  data,
  headers = {},
  requiresAuth = false,
  isFormData = false,
  ...otherParams
}: ClientParams) => {
  const requestHeaders = { ...headers };

  if (isFormData || data instanceof FormData) {
    delete requestHeaders['Content-Type'];
  }

  return api({
    method,
    url,
    data,
    headers: requestHeaders,
    ...otherParams,
  });
};

export default client;
