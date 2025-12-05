import { useForm } from 'react-hook-form';
import api from '@api';
import { useDispatch } from 'react-redux';
import { setGetStartUser } from 'src/store/reducers/isGeStart';
import { setOnBoardUser } from 'src/store/reducers/onBoardUser';

type FormValues = {
  mobileNo: string;
  password: string;
  countryCode: string;
};

const useLogin = () => {
  const dispatch = useDispatch();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      mobileNo: '',
      password: '',
      countryCode: '+1',
    },
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const newData = {
        phoneNumber: `${data.countryCode}${data.mobileNo}`,
        password: data.password,
      };
      const response = await api.AUTH.login(newData);
      if (response?.status === 'success') {
        dispatch(
          setGetStartUser({ isOnboarding: true, token: response?.data?.token }),
        );
        dispatch(setOnBoardUser(response?.data?.user));
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return {
    onSubmit,
    handleSubmit,
    control,
    errors,
    setValue,
  };
};

export default useLogin;
