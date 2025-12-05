import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { routes } from '@utils';
import api from '../../../api';
import { useState } from 'react';

type FormValues = {
  mobileNo: string;
};

const useCreateAccount = () => {
  const navigation = useNavigation<NavigationProp<any, any>>();
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      mobileNo: '',
    },
    mode: 'all',
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      const newData = {
        phoneNumber: selectedCountry?.code + data.mobileNo,
      };
      const response = await api?.AUTH?.sendOtp?.(newData);
      try {
        if (response?.status === 'success') {
          setLoading(false);
          navigation.navigate(routes.auth.verifyOtp, {
            item: data.mobileNo,
            code: selectedCountry?.code,
          });
        }
      } catch (error) {
        setLoading(false);
        console.log('Error parsing OTP response:', error);
      }
    } catch (error) {
      setLoading(false);
      console.log('Create account error: ', error);
    }
  };

  return {
    onSubmit,
    handleSubmit,
    control,
    errors,
    selectedCountry,
    setSelectedCountry,
    loading,
  };
};

export default useCreateAccount;
