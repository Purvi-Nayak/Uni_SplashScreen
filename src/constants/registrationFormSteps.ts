import { FieldConfig } from 'src/components/forms/FieldRenderer/types';
import { Icon } from '@assets';

export interface StepConfig {
  title: string;
  description: string;
  fields: FieldConfig[];
  canSkip?: boolean;
}

export interface RegistrationStepsConfig {
  [key: string]: StepConfig;
}

// Define types for the API data structure
interface Interest {
  id: number;
  name: string;
  slug: string;
  categoryId: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  interests: Interest[];
}

// Add Activity interface
interface Activity {
  id: number;
  name: string;
  description: string | null;
  slug: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const createRegistrationSteps = (
  values: any,
  errors: any,
  touched: any,
  handleChange: any,
  setFieldTouched: any,
  setFieldValue: any,
  getFieldError: (fieldName: string) => string | undefined,
  genderOptions: any,
  pronounceOptions: any,
  interestsOptions: Interest[],
  majorsData: string[],
  collegesData: any[],
  activitiesData: Activity[], // Add activities parameter
  relationshipStatusOptions: any[], // Add relationship status parameter
): RegistrationStepsConfig => ({
  step1: {
    title: "When's your birthday?",
    description: 'This helps us personalize your experience',
    fields: [
      {
        name: 'dob',
        type: 'dob',
        required: true,
        value: values?.dob,
        handleChange: (e: string) => setFieldValue('dob', e),
        handleBlur: () => setFieldTouched('dob', true),
        error: getFieldError('dob'),
      },
    ],
  },

  step2: {
    title: 'About You',
    description:
      'Add your first and last name to help friends find you easily.',
    fields: [
      {
        name: 'firstName',
        type: 'text',
        placeholder: 'Enter your first name',
        required: true,
        value: values?.firstName || '',
        handleChange: (e: string) => handleChange('firstName')(e),
        handleBlur: () => setFieldTouched('firstName', true),
        error: getFieldError('firstName'),
      },
      {
        name: 'lastName',
        type: 'text',
        placeholder: 'Enter your last name',
        required: true,
        value: values?.lastName || '',
        handleChange: (e: string) => handleChange('lastName')(e),
        handleBlur: () => setFieldTouched('lastName', true),
        error: getFieldError('lastName'),
      },
    ],
  },

  step3: {
    title: "What's your email?",
    description: 'Use a valid email address to set up your account.',
    fields: [
      {
        name: 'email',
        type: 'email',
        placeholder: 'Enter your email address',
        required: true,
        value: values?.email || '',
        handleChange: (e: string) => handleChange('email')(e),
        handleBlur: () => setFieldTouched('email', true),
        error: getFieldError('email'),
      },
    ],
  },

  step4: {
    title: 'Select Gender',
    description: 'Choose your gender to personalize your experience.',
    fields: [
      {
        name: 'gender',
        type: 'dropdown',
        placeholder: 'Select your gender',
        required: true,
        value: values?.gender,
        options: genderOptions,
        handleChange: (e: string) => setFieldValue('gender', e),
        handleBlur: () => setFieldTouched('gender', true),
        error: getFieldError('gender'),
      },
      {
        name: 'pronouns',
        type: 'dropdown',
        placeholder: 'Select your pronouns',
        required: true,
        value: values?.pronouns,
        options: pronounceOptions,
        handleChange: (e: string) => setFieldValue('pronouns', e),
        handleBlur: () => setFieldTouched('pronouns', true),
        error: getFieldError('pronouns'),
      },
    ],
  },

  step5: {
    title: 'Choose Your Interests',
    description:
      'Pick up to 10 categories you love. This helps personalize your feed.',
    fields: [
      {
        name: 'interests',
        type: 'categorySelector',
        required: true,
        value: values?.interests || [],
        maxSelection: 10,
        categoriesData: interestsOptions || [],
        handleChange: (selectedInterests: number[]) =>
          setFieldValue('interests', selectedInterests),
        handleBlur: () => setFieldTouched('interests', true),
        error: getFieldError('interests'),
      },
    ],
  },

  step6: {
    title: `Where do you go to school? If you've graduated, type in where you went.`,
    description: `Don't see your school below? Start typing to search.`,
    canSkip: true,
    fields: [
      {
        name: 'collegeId',
        type: 'dropdown',
        placeholder: 'Search your college or university',
        required: false,
        value: values?.collegeId,
        options: collegesData,
        handleChange: (e: number) => setFieldValue('collegeId', e),
        handleBlur: () => setFieldTouched('collegeId', true),
        error: getFieldError('collegeId'),
      },
    ],
  },

  step7: {
    title: 'When do you expect to graduate?',
    description: 'If it changes, all good, you can edit your profile.',
    canSkip: true,
    fields: [
      {
        name: 'graduationYear',
        type: 'dropdown',
        placeholder: 'Select graduation year',
        required: false,
        value: values?.graduationYear,
        options: [
          { label: '2024', value: 2024 },
          { label: '2025', value: 2025 },
          { label: '2026', value: 2026 },
          { label: '2027', value: 2027 },
          { label: '2028', value: 2028 },
          { label: '2029', value: 2029 },
          { label: '2030', value: 2030 },
        ],
        handleChange: (e: number) => setFieldValue('graduationYear', e),
        handleBlur: () => setFieldTouched('graduationYear', true),
        error: getFieldError('graduationYear'),
      },
    ],
  },

  step8: {
    title: "What's your major?",
    description:
      'Show off what you’re studying. If your major isn’t listed, select the one that is most similar',
    canSkip: true,
    fields: [
      {
        name: 'major',
        label: 'Major/Field of Study',
        type: 'majorSelector',
        required: false,
        value: values?.major || '',
        maxSelection: 1,
        availableOptions: majorsData,
        handleChange: (selectedMajor: string) =>
          setFieldValue('major', selectedMajor),
        handleBlur: () => setFieldTouched('major', true),
        error: getFieldError('major'),
      },
    ],
  },

  step9: {
    title: 'Extracurricular Activities',
    description:
      'Based on your interests, choose the extracurriculars that define you (select 1-3).',
    fields: [
      {
        name: 'extracurriculars',
        label: 'Extracurricular Activities',
        type: 'extraCurricularSelector',
        required: true,
        value: values?.extracurriculars || [],
        maxSelection: 3,
        availableOptions: activitiesData,
        handleChange: (selectedActivities: number[]) =>
          setFieldValue('extracurriculars', selectedActivities),
        handleBlur: () => setFieldTouched('extracurriculars', true),
        error: getFieldError('extracurriculars'),
      },
    ],
  },

  step10: {
    title: 'Your Bio',
    description: 'Share a little about yourself — what makes you, you.',
    fields: [
      {
        name: 'bio',
        type: 'text',
        placeholder: 'Write something about yourself...',
        multiline: true,
        numberOfLines: 4,
        maxLength: 280,
        required: true,
        value: values?.bio || '',
        handleChange: (e: string) => handleChange('bio')(e),
        handleBlur: () => setFieldTouched('bio', true),
        error: getFieldError('bio'),
      },
      {
        name: 'socialMediaSeparator',
        type: 'sectionHeader',
        title: 'Link Your Socials',
        description:
          'Add your Instagram, TikTok, Snapchat, and Facebook links to let people find you easily.',
        required: false,
      },
      {
        name: 'facebook',
        type: 'text',
        placeholder: 'Facebook profile link',
        required: false,
        icons: Icon.FaceBookIcon,
        value: values?.socialLinks?.facebook || '',
        handleChange: (e: string) => {
          setFieldValue('socialLinks', {
            ...values.socialLinks,
            facebook: e,
          });
        },
        handleBlur: () => setFieldTouched('facebook', true),
        error: getFieldError('facebook'),
      },
      {
        name: 'instagram',
        type: 'text',
        placeholder: 'Instagram profile link',
        required: false,
        icons: Icon.InstagramIcon,
        value: values?.socialLinks?.instagram || '',
        handleChange: (e: string) => {
          setFieldValue('socialLinks', {
            ...values.socialLinks,
            instagram: e,
          });
        },
        handleBlur: () => setFieldTouched('instagram', true),
        error: getFieldError('instagram'),
      },
      {
        name: 'tiktok',
        type: 'text',
        placeholder: 'TikTok profile link',
        required: false,
        icons: Icon.TikTokIcon,
        value: values?.socialLinks?.tiktok || '',
        handleChange: (e: string) => {
          setFieldValue('socialLinks', {
            ...values.socialLinks,
            tiktok: e,
          });
        },
        handleBlur: () => setFieldTouched('tiktok', true),
        error: getFieldError('tiktok'),
      },
      {
        name: 'snapchat',
        type: 'text',
        placeholder: 'Snapchat profile link',
        required: false,
        icons: Icon.SnapChatIcon,
        value: values?.socialLinks?.snapchat || '',
        handleChange: (e: string) => {
          setFieldValue('socialLinks', {
            ...values.socialLinks,
            snapchat: e,
          });
        },
        handleBlur: () => setFieldTouched('snapchat', true),
        error: getFieldError('snapchat'),
      },
    ],
  },

  step11: {
    title: 'Add your profile picture',
    description: 'Add a picture to make your profile stand out.',
    fields: [
      {
        name: 'profileImage',
        type: 'imagePicker',
        required: true,
        value: values?.profileImage,
        handleChange: (imageData: any) =>
          setFieldValue('profileImage', imageData),
        handleBlur: () => setFieldTouched('profileImage', true),
        error: getFieldError('profileImage'),
      },
    ],
  },

  step12: {
    title: 'Relationship Status',
    description: `Let friends know your relationship status or keep it private, it's up to you.`,
    canSkip: true,
    fields: [
      {
        name: 'relationshipStatus',
        type: 'dropdown',
        placeholder: 'Relationship Status',
        required: false,
        value: values?.relationshipStatus,
        options: relationshipStatusOptions,
        handleChange: (e: string) => setFieldValue('relationshipStatus', e),
        handleBlur: () => setFieldTouched('relationshipStatus', true),
        error: getFieldError('relationshipStatus'),
      },
    ],
  },

  step13: {
    title: 'Secure Your Account',
    description: 'Choose a password and confirm it to protect your profile.',
    fields: [
      {
        name: 'password',
        type: 'password',
        placeholder: 'Enter your password',
        required: true,
        maxLength: 20,
        value: values?.password || '',
        handleChange: (e: string) => handleChange('password')(e),
        handleBlur: () => setFieldTouched('password', true),
        error: getFieldError('password'),
      },
      {
        name: 'confirmPassword',
        type: 'confirmPassword',
        placeholder: 'Confirm your password',
        required: true,
        maxLength: 20,
        value: values?.confirmPassword || '',
        handleChange: (e: string) => handleChange('confirmPassword')(e),
        handleBlur: () => setFieldTouched('confirmPassword', true),
        error: getFieldError('confirmPassword'),
      },
    ],
  },
});
