import client from './Client';
import { constants } from '@utils';

const api = {
  CONSTANTS: {
    getKeyList: (key: string) => client({ url: `/static/${key}` }),
  },
  AUTH: {
    sendOtp: (data: any) =>
      client({ method: constants.METHODS.POST, url: `/auth/send-phone`, data }),
    verifyOtp: (data: any) =>
      client({
        method: constants.METHODS.POST,
        url: `/auth/verify-phone`,
        data,
      }),
    onBoarding: (data: any, isFormData = false) =>
      client({
        method: constants.METHODS.PATCH,
        url: `/users/profile/complete`,
        data,
        isFormData,
      }),
    interests: () => client({ url: `/admin/interests/categories` }),
    colleges: () => client({ url: `/admin/colleges?limit=72` }),
    extraCurricular: () => client({ url: `/admin/extracurriculars` }),
    me: () => client({ url: `/users/me` }),
    login: (data: any) =>
      client({
        method: constants.METHODS.POST,
        url: `/auth/login`,
        data,
      }),
  },
};

export default api;
