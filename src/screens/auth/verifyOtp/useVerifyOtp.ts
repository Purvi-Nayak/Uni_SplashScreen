import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import api from '../../../api';
import { constants, routes } from '@utils';
import { setOnBoardUser } from 'src/store/reducers/onBoardUser';
import { setGetStartUser } from 'src/store/reducers/isGeStart';

type FormValues = {
  otp: string;
};

const useVerifyOtp = (item, code) => {
  const navigation = useNavigation<NavigationProp<any, any>>();
  const dispatch = useDispatch();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      otp: '',
    },
    mode: 'onBlur',
  });

  const onSubmit = async (data: FormValues) => {
    // Update this before release
    // if (constants.environment === 'development') {
    //   navigation.navigate(routes.auth.register);
    //   return;
    // }
    const newData = {
      phoneNumber: `${code}${item}`,
      otp: data.otp,
    };
    try {
      const response = await api?.AUTH?.verifyOtp?.(newData);
      if (response?.status === 'success') {
        dispatch(setOnBoardUser(response?.data?.user));
        dispatch(setGetStartUser({ token: response?.data?.token }));
        navigation.navigate(routes.auth.register);
      }
    } catch (error) {
      console.log('OTP verification error: ', error);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return {
    onSubmit,
    handleSubmit,
    control,
    errors,
    handleBack,
  };
};

export default useVerifyOtp;
