import { Alert, Platform } from 'react-native';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import Geolocation from '@react-native-community/geolocation';

import moment from 'moment';
import { useFormik } from 'formik';

import { constants, helpers, routes } from '@utils';
import {
  createRegistrationSteps,
  RegistrationStepsConfig,
} from 'src/constants/registrationFormSteps';
import api from '@api';

import validationSchema from 'src/utils/validationSchema';
import { setGetStartUser } from 'src/store/reducers/isGeStart';

interface Activity {
  id: number;
  name: string;
  description: string | null;
  slug: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

type RegistrationFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  dob: string;
  gender: string;
  pronouns: string;
  relationshipStatus: string;
  bio: string;
  collegeId: number;
  educationEmail: string;
  major: string;
  graduationYear: number;
  interests: number[];
  extracurriculars: number[];
  socialLinks: {
    instagram?: string;
    tiktok?: string;
    snapchat?: string;
    facebook?: string;
  };
  profileImage: any;
  password: string;
  confirmPassword: string;
  lat: number;
  long: number;
};

const useRegistration = () => {
  const navigation = useNavigation<NavigationProp<any, any>>();
  const [currentStep, setCurrentStep] = useState(1);
  const [genderOptions, setGenderOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [pronounceOptions, setPronounceOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [interestsOptions, setInterestsOptions] = useState([]);
  const [majorsData, setMajorsData] = useState<string[]>([]);
  const [collegesData, setCollegesData] = useState<
    { label: string; value: number }[]
  >([]);
  const [activitiesData, setActivitiesData] = useState<Activity[]>([]);
  const [relationshipStatusOptions, setRelationshipStatusOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [meData, setMeData] = useState<any>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const dispatch = useDispatch();

  // Helper function to parse social links
  const parseSocialLinks = (socialLinks: any) => {
    if (!socialLinks) {
      return { instagram: '', tiktok: '', snapchat: '', facebook: '' };
    }

    // Handle if socialLinks is a string (JSON)
    if (typeof socialLinks === 'string') {
      try {
        const parsed = JSON.parse(socialLinks);
        return {
          instagram: parsed.instagram || '',
          tiktok: parsed.tiktok || '',
          snapchat: parsed.snapchat || '',
          facebook: parsed.facebook || '',
        };
      } catch (e) {
        return { instagram: '', tiktok: '', snapchat: '', facebook: '' };
      }
    }

    // Handle if socialLinks is already an object
    return {
      instagram: socialLinks.instagram || '',
      tiktok: socialLinks.tiktok || '',
      snapchat: socialLinks.snapchat || '',
      facebook: socialLinks.facebook || '',
    };
  };

  const getInitialValuesFromUserData = (userData: any) => {
    if (!userData) {
      return {
        firstName: '',
        lastName: '',
        email: '',
        dob: '',
        gender: '',
        pronouns: '',
        relationshipStatus: '',
        bio: '',
        collegeId: 0,
        educationEmail: '',
        major: '',
        graduationYear: 0,
        interests: [],
        extracurriculars: [],
        socialLinks: {
          instagram: '',
          tiktok: '',
          snapchat: '',
          facebook: '',
        },
        profileImage: null,
        password: '',
        confirmPassword: '',
        lat: 0,
        long: 0,
      };
    }

    const interestIds =
      userData.interests?.map((interest: any) => interest.id) || [];

    const extracurricularIds =
      userData.extracurriculars?.map((activity: any) => activity.id) || [];

    const socialLinks = parseSocialLinks(userData.socialLinks);

    return {
      firstName: userData.firstName || '',
      lastName: userData.lastName || '',
      email: userData.email || '',
      dob: userData.dob || '',
      gender: userData.gender || '',
      pronouns: userData.pronouns || '',
      relationshipStatus: userData.relationshipStatus || '',
      bio: userData.bio || '',
      collegeId: userData.collegeId || 0,
      educationEmail: userData.educationEmail || '',
      major: userData.major || '',
      graduationYear: userData.graduationYear || 0,
      interests: interestIds,
      extracurriculars: extracurricularIds,
      socialLinks: socialLinks,
      profileImage: userData.profileImage
        ? { uri: constants.IMAGE_URL + userData.profileImage }
        : null,
      password: '',
      confirmPassword: '',
      lat: userData.lat || 0,
      long: userData.long || 0,
    };
  };

  const fetchMe = async () => {
    try {
      const response = await api?.AUTH?.me();
      if (response?.status === 'success') {
        const userData = response?.data;
        setMeData(userData);
      }
    } catch (error) {
      console.log('error fetching user data:', error);
    }
  };

  const fetchGenderData = async () => {
    try {
      const response = await api?.CONSTANTS.getKeyList('gender');
      if (response?.status === 'success') {
        const genderOptions = Object?.entries?.(response?.data)?.map?.(
          ([label, value]) => ({
            label: value,
            value: label,
          }),
        );
        setGenderOptions(genderOptions);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  const fetchPronounceData = async () => {
    try {
      const response = await api?.CONSTANTS.getKeyList('pronouns');
      if (response?.status === 'success') {
        const pronounceOptions = Object?.entries?.(response?.data)?.map?.(
          ([label, value]) => ({
            label: value,
            value: label,
          }),
        );
        setPronounceOptions(pronounceOptions);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  const fetchInterestsData = async () => {
    try {
      const response = await api?.AUTH?.interests();
      if (response?.status === 'success') {
        setInterestsOptions(response?.data);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  const fetchMejor = async () => {
    try {
      const response = await api?.CONSTANTS?.getKeyList('majors');
      if (response?.status === 'success') {
        setMajorsData(response?.data);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  const fetchColleges = async () => {
    try {
      const response = await api?.AUTH?.colleges();
      if (response?.status === 'success') {
        const data = response?.data?.map?.((college: any) => ({
          label: college?.name,
          value: college?.id,
        }));
        setCollegesData(data);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  const fetchActivities = async () => {
    try {
      const response = await api?.AUTH.extraCurricular();
      if (response?.status === 'success') {
        setActivitiesData(response?.data);
      }
    } catch (error) {
      console.log('error fetching activities:', error);
    }
  };

  const fetchRelationshipStatusData = async () => {
    try {
      const response = await api?.CONSTANTS.getKeyList('relationshipStatus');
      if (response?.status === 'success') {
        const relationshipStatusOptions = Object?.entries?.(
          response?.data,
        )?.map?.(([label, value]) => ({
          label: value,
          value: label,
        }));
        setRelationshipStatusOptions(relationshipStatusOptions);
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  const loadAllData = async () => {
    try {
      const [userData] = await Promise.all([
        fetchMe(),
        fetchGenderData(),
        fetchPronounceData(),
        fetchInterestsData(),
        fetchMejor(),
        fetchColleges(),
        fetchActivities(),
        fetchRelationshipStatusData(),
      ]);

      if (userData) {
        const initialValues = getInitialValuesFromUserData(userData);

        Object.keys(initialValues).forEach(key => {
          setFieldValue(key, initialValues[key]);
        });
      }

      setIsDataLoaded(true);
    } catch (error) {
      console.log('Error loading data:', error);
      setIsDataLoaded(true); // Still mark as loaded to show the form
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleRegistrationComplete = (data: RegistrationFormValues) => {
    console.log('Registration completed with data:', data);
  };

  const {
    handleChange,
    values,
    errors,
    touched,
    setFieldTouched,
    setFieldValue,
    handleSubmit,
    validateForm,
    setTouched,
    setValues,
  } = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      dob: '',
      gender: '',
      pronouns: '',
      relationshipStatus: '',
      bio: '',
      collegeId: 0,
      educationEmail: '',
      major: '',
      graduationYear: 0,
      interests: [],
      extracurriculars: [],
      socialLinks: {
        instagram: '',
        tiktok: '',
        snapchat: '',
        facebook: '',
      },
      profileImage: null,
      password: '',
      confirmPassword: '',
      lat: 0,
      long: 0,
    },
    validationSchema: validationSchema.registrationValidationSchema,
    onSubmit: handleRegistrationComplete,
    enableReinitialize: true,
  });

  // Update form values when user data is loaded
  useEffect(() => {
    if (meData && isDataLoaded) {
      const initialValues = getInitialValuesFromUserData(meData);
      setValues(initialValues);
    }
  }, [meData, isDataLoaded, setValues]);

  const getFieldError = (fieldName: string) => {
    if (['instagram', 'tiktok', 'snapchat', 'facebook'].includes(fieldName)) {
      if (touched.socialLinks?.[fieldName] && errors.socialLinks?.[fieldName]) {
        return errors.socialLinks[fieldName] as string;
      }
      return undefined;
    }

    if (touched[fieldName] && errors[fieldName]) {
      if (typeof errors[fieldName] === 'string') {
        return errors[fieldName] as string;
      } else if (Array.isArray(errors[fieldName])) {
        return errors[fieldName] as string;
      } else if (typeof errors[fieldName] === 'object') {
        const nestedErrors = errors[fieldName] as any;
        const nestedTouched = touched[fieldName] as any;

        if (nestedTouched?.code && nestedErrors?.code) return nestedErrors.code;
        if (nestedTouched?.mobile && nestedErrors?.mobile)
          return nestedErrors.mobile;

        return 'This field is required';
      }
    }
    return undefined;
  };

  if (!isDataLoaded) {
    return {
      currentStep,
      totalSteps: 0,
      currentStepConfig: null,
      registrationSteps: {},
      isLastStep: false,
      goToNextStep: async () => false,
      goToPreviousStep: () => {},
      skipCurrentStep: () => {},
      goToStep: () => {},
      validateCurrentStep: async () => false,
      formValues: values,
      formErrors: errors,
      formTouched: touched,
    };
  }

  const registrationSteps: RegistrationStepsConfig = createRegistrationSteps(
    values,
    errors,
    touched,
    handleChange,
    setFieldTouched,
    setFieldValue,
    getFieldError,
    genderOptions,
    pronounceOptions,
    interestsOptions,
    majorsData,
    collegesData,
    activitiesData,
    relationshipStatusOptions,
  );

  const totalSteps = Object.keys(registrationSteps).length;
  const currentStepKey = `step${currentStep}`;
  const currentStepConfig = registrationSteps[currentStepKey];

  const hasProfileImage = (data: any) => {
    return data.profileImage && data.profileImage.uri;
  };

  const validateCurrentStep = async (): Promise<boolean> => {
    const stepFields = currentStepConfig.fields
      .map(field => field.name)
      .filter(name => name !== 'socialMediaSeparator');

    const touchedFields = {};
    stepFields.forEach(fieldName => {
      if (['instagram', 'tiktok', 'snapchat', 'facebook'].includes(fieldName)) {
        touchedFields['socialLinks'] = {
          ...touched.socialLinks,
          [fieldName]: true,
        };
      } else {
        touchedFields[fieldName] = true;
      }
    });
    setTouched({ ...touched, ...touchedFields });

    const stepErrors = await validateForm();

    const hasStepErrors = stepFields.some(fieldName => {
      const field = currentStepConfig.fields.find(f => f.name === fieldName);
      const isRequired = field?.required;

      if (['instagram', 'tiktok', 'snapchat', 'facebook'].includes(fieldName)) {
        const hasError = stepErrors.socialLinks?.[fieldName];
        return isRequired && hasError;
      }

      if (fieldName === 'extracurriculars' && isRequired) {
        const selectedActivities = values.extracurriculars || [];
        return selectedActivities.length === 0;
      }

      const hasError = stepErrors[fieldName];
      return isRequired && hasError;
    });

    const currentStepValues = {};
    const socialLinksInStep = {};
    let hasSocialLinks = false;

    stepFields.forEach(field => {
      if (['instagram', 'tiktok', 'snapchat', 'facebook'].includes(field)) {
        const value = values.socialLinks?.[field] || '';
        socialLinksInStep[field] = value;
        hasSocialLinks = true;
      } else {
        let value = values[field];
        if (field === 'dob' && value) {
          value = moment(value).format('YYYY-MM-DD');
        }
        currentStepValues[field] = value;
      }
    });

    if (hasSocialLinks) {
      currentStepValues['socialLinks'] = socialLinksInStep;
    }

    try {
      let response;

      const containsImage = hasProfileImage(currentStepValues);

      if (containsImage) {
        if (currentStepValues['profileImage']?.type) {
          const formData = new FormData();
          formData.append('profileImage', currentStepValues['profileImage']);
          response = await api.AUTH.onBoarding(formData, true);
        } else {
          return !hasStepErrors;
        }
      } else {
        response = await api.AUTH.onBoarding(currentStepValues, false);
      }

      if (response?.status === 'success') {
        return !hasStepErrors;
      } else {
        console.log('API response error:', response);
        return false;
      }
    } catch (error) {
      console.log('Error submitting step data:', error);
      return false;
    }
  };

  const goToNextStep = async (): Promise<boolean> => {
    const isValid = await validateCurrentStep();

    if (isValid || currentStepConfig.canSkip) {
      if (currentStep < totalSteps) {
        setCurrentStep(prev => prev + 1);
        return true;
      } else {
        handleSubmit();
        return true;
      }
    }

    return false;
  };

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  const skipCurrentStep = () => {
    if (currentStepConfig.canSkip) {
      if (currentStep < totalSteps) {
        setCurrentStep(prev => prev + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const goToStep = (step: number) => {
    if (step >= 1 && step <= totalSteps) {
      setCurrentStep(step);
    }
  };

  const GetPermission = async () => {
    const hasPermission = await helpers.requestLocationPermission();
    if (!hasPermission && Platform.OS === 'android') {
      const permissionGranted = await helpers.requestLocationPermission();
      if (permissionGranted) {
        return true;
      } else {
        alert('Please allow location');
        return false;
      }
    } else {
      return true;
    }
  };

  const useMyLocation = async (): Promise<{
    lat: number;
    long: number;
  } | null> => {
    const hasPermission = await GetPermission();
    if (!hasPermission) return null;

    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        position => {
          const location = {
            lat: position.coords.latitude,
            long: position.coords.longitude,
          };
          resolve(location);
        },
        error => {
          Alert.alert(error.message || 'Error getting location');
          reject(error);
        },
        {
          enableHighAccuracy: false,
          timeout: 20000,
          maximumAge: 0,
        },
      );
    });
  };

  const submitLocationData = async () => {
    try {
      const data = await useMyLocation();
      if (!data) {
        throw new Error(
          'Location permission not granted or location not found',
        );
      }
      const response = await api.AUTH.onBoarding(data, false);
      if (response?.status === 'success') {
        dispatch(setGetStartUser({ isOnboarding: true }));
        console.log('Location data submitted successfully', response);
      } else {
        console.log('Failed to submit location data:', response);
      }
    } catch (error) {
      console.log('Error submitting location data:', error);
      throw error;
    }
  };

  return {
    currentStep,
    totalSteps,
    currentStepConfig,
    registrationSteps,
    isLastStep: currentStep === totalSteps,
    goToNextStep,
    goToPreviousStep,
    skipCurrentStep,
    goToStep,
    validateCurrentStep,
    formValues: values,
    formErrors: errors,
    formTouched: touched,
    submitLocationData,
  };
};

export default useRegistration;
