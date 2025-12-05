import * as Yup from 'yup';

const mobileValidationRules = {
  required: 'Phone number is required',
  minLength: {
    value: 10,
    message: 'Phone number must be at least 10 digits',
  },
  pattern: {
    value: /^[0-9]+$/,
    message: 'Only numeric values are allowed',
  },
};

const otpValidationRules = {
  required: 'OTP is required',
  minLength: {
    value: 6,
    message: 'OTP must be 6 digits',
  },
  pattern: {
    value: /^[0-9]{6}$/,
    message: 'OTP must be 6 numeric digits',
  },
};

const firstNameValidationRules = {
  required: 'First name is required',
  minLength: {
    value: 2,
    message: 'First name must be at least 2 characters',
  },
  pattern: {
    value: /^[a-zA-Z\s]+$/,
    message: 'First name can only contain letters',
  },
};

const lastNameValidationRules = {
  required: 'Last name is required',
  minLength: {
    value: 2,
    message: 'Last name must be at least 2 characters',
  },
  pattern: {
    value: /^[a-zA-Z\s]+$/,
    message: 'Last name can only contain letters',
  },
};

const emailValidationRules = {
  required: 'Email is required',
  pattern: {
    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    message: 'Please enter a valid email address',
  },
};

const createAccountValidationRules = {
  firstName: {
    required: 'First name is required',
    minLength: {
      value: 2,
      message: 'First name must be at least 2 characters',
    },
    pattern: {
      value: /^[a-zA-Z\s]+$/,
      message: 'First name can only contain letters',
    },
  },
  lastName: {
    required: 'Last name is required',
    minLength: {
      value: 2,
      message: 'Last name must be at least 2 characters',
    },
    pattern: {
      value: /^[a-zA-Z\s]+$/,
      message: 'Last name can only contain letters',
    },
  },
  email: {
    required: 'Email is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Please enter a valid email address',
    },
  },
  password: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters',
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      message:
        'Password must contain at least one lowercase letter, one uppercase letter, one number and one special character',
    },
  },
  confirmPassword: {
    required: 'Confirm password is required',
    validate: (value: string, getValues: () => any) => {
      const password = getValues().password;
      return value === password || 'Passwords do not match';
    },
  },
  gender: {
    required: 'Please select your gender',
  },
  pronouns: {
    required: 'Please select your pronouns',
  },
  maritalStatus: {
    required: 'Please select your marital status',
  },
};

const personalInfoV2ValidationRules = {
  profileImage: {
    required: 'Profile image is required',
  },
  dateOfBirth: {
    required: 'Date of birth is required',
  },
  zodiacSign: {
    required: 'Please select your zodiac sign',
  },
  bio: {
    required: 'Bio is required',
    minLength: {
      value: 10,
      message: 'Bio must be at least 10 characters',
    },
    maxLength: {
      value: 500,
      message: 'Bio must not exceed 500 characters',
    },
  },
};

const loginValidationRules = {
  password: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters',
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      message:
        'Password must contain at least one lowercase letter, one uppercase letter, one number and one special character',
    },
  },
};

const registrationValidationSchema = Yup.object().shape({
  dob: Yup.string().required('Date of birth is required'),
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  gender: Yup.string().required('Gender is required'),
  pronouns: Yup.string().required('Pronouns are required'),
  interests: Yup.array()
    .min(1, 'Please select at least one interest')
    .required('Interests are required'),
  collegeId: Yup.number(),
  educationEmail: Yup.string().email('Invalid email format'),
  graduationYear: Yup.number(),
  extracurriculars: Yup.array()
    .min(1, 'Please select at least one extracurricular activity')
    .max(3, 'You can select up to 3 extracurricular activities')
    .required('Extracurricular activities are required'),
  bio: Yup.string()
    .min(10, 'Bio must be at least 10 characters')
    .max(280, 'Bio must be less than 280 characters')
    .required('Bio is required'),
  socialLinks: Yup.object({
    instagram: Yup.string(),
    twitter: Yup.string(),
    linkedin: Yup.string(),
  }),
  profileImage: Yup.object().required('Profile image is required'),
  relationshipStatus: Yup.string(),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
  lat: Yup.number().required('Latitude is required'),
  long: Yup.number().required('Longitude is required'),
});

export default {
  mobileValidationRules,
  otpValidationRules,
  firstNameValidationRules,
  lastNameValidationRules,
  emailValidationRules,
  createAccountValidationRules,
  personalInfoV2ValidationRules,
  loginValidationRules,
  registrationValidationSchema,
};
