import { DynamicFormConfig } from '../types/dynamicForm';

export const registrationFormConfig: DynamicFormConfig = {
  steps: [
    {
      id: 'dateOfBirth',
      title: 'When is your birthday?',
      description: 'We use your age to provide better recommendations.',
      component: 'dateOfBirth',
      required: true,
      showSkip: false,
      showBack: false,
    },
    {
      id: 'personalInfo',
      title: 'Tell us about yourself',
      description: 'We need some basic information to set up your profile.',
      component: 'firstLast',
      required: true,
      showSkip: false,
      showBack: true,
    },
    {
      id: 'contact',
      title: 'What is your email?',
      description: 'Use a valid email address to set up your account.',
      component: 'email',
      required: true,
      showSkip: false,
      showBack: true,
    },
    {
      id: 'genderInfo',
      title: 'Gender & Identity',
      description: 'Help us personalize your experience.',
      component: 'gender',
      required: true,
      showSkip: false,
      showBack: true,
    },
    {
      id: 'education',
      title: 'Education Details',
      description: 'Tell us about your academic background (Optional).',
      component: 'college',
      required: false,
      showSkip: true,
      showBack: true,
    },
    {
      id: 'graduationInfo',
      title: 'Graduation Year',
      description: 'When did you graduate or will you graduate? (Optional)',
      component: 'graduationYear',
      required: false,
      showSkip: true,
      showBack: true,
    },
    {
      id: 'majorInfo',
      title: 'Major',
      description: `Select your field of study (Optional).`,
      component: 'major',
      required: false, // Changed to optional
      showSkip: true, // Allow skip
      showBack: true,
    },
    {
      id: 'activities',
      title: 'Extra-Curricular Activities',
      description: 'What activities are you involved in?',
      component: 'extraCurricular',
      required: true,
      showSkip: false,
      showBack: true,
    },
    {
      id: 'bio',
      title: 'Your Bio',
      description: 'Share a little about yourself — what makes you, you.',
      component: 'bio',
      required: true,
      showSkip: false,
      showBack: true,
    },
    {
      id: 'profileImage',
      title: 'Add Profile Picture',
      description: 'Add a picture to make your profile stand out.',
      component: 'profileImage',
      required: true,
      showSkip: false,
      showBack: true,
    },
    {
      id: 'relationshipStatus',
      title: 'Relationship Status',
      description:
        "Let friends know your relationship status or keep it private, it's up to you (Optional).",
      component: 'relationshipStatus',
      required: false, // Changed to optional
      showSkip: true, // Allow skip
      showBack: true,
    },
    {
      id: 'security',
      title: 'Create Password',
      description: 'Choose a strong password to secure your account.',
      component: 'password',
      required: true,
      showSkip: false,
      showBack: true,
    },
    {
      id: 'location',
      component: 'location',
      required: true,
      showSkip: false,
      showBack: true,
    },
  ],
  onComplete: data => {
    console.log('Registration completed:', data);
  },
  onStepChange: (step, data) => {
    console.log(`Step ${step} data:`, data);
  },
};
