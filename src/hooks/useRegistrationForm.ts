import { useForm } from 'react-hook-form';
import { useState, useCallback, useEffect } from 'react';
import { validationShema } from '@utils';

// Complete form data interface
export interface RegistrationFormData {
  // Step 1: Basic Info
  firstName: string;
  lastName: string;

  // Step 2: Contact
  email: string;

  // Step 3: Personal Details
  gender: string;
  dateOfBirth: Date | null;

  // Additional fields if needed
  password?: string;
  confirmPassword?: string;

  // Interests (handled separately but stored here for persistence)
  interests: Array<{
    id: number;
    name: string;
    type: 'parent' | 'subcategory';
    parentId?: number;
    parentName?: string;
  }>;
}

export const useRegistrationForm = () => {
  // Main form controller
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    trigger,
    watch,
    setValue,
    getValues,
    reset,
    clearErrors,
  } = useForm<RegistrationFormData>({
    mode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      gender: '',
      dateOfBirth: null,
      password: '',
      confirmPassword: '',
      interests: [],
    },
  });

  // Track which steps have been completed
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  // Track current step data validation status
  const [stepValidation, setStepValidation] = useState<Record<number, boolean>>(
    {},
  );

  // Watch all form values for real-time updates
  const watchedValues = watch();

  // Validation rules for each step
  const stepValidationRules = {
    1: ['firstName', 'lastName'], // First/Last Name step
    2: ['email'], // Email step
    3: ['gender', 'dateOfBirth'], // Gender step
    // Steps 4+ are interests (handled separately)
  };

  // Password validation rules (if password step is needed)
  const passwordValidationRules = {
    password: {
      required: 'Password is required',
      minLength: {
        value: 8,
        message: 'Password must be at least 8 characters',
      },
      pattern: {
        value:
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
        message:
          'Password must contain at least one lowercase letter, one uppercase letter, one number and one special character',
      },
    },
    confirmPassword: {
      required: 'Please confirm your password',
      validate: (value: string) => {
        const password = getValues('password');
        return value === password || 'Passwords do not match';
      },
    },
  };

  // Get validation rules for specific field
  const getFieldValidationRules = useCallback(
    (fieldName: keyof RegistrationFormData) => {
      switch (fieldName) {
        case 'firstName':
          return validationShema.createAccountValidationRules.firstName;
        case 'lastName':
          return validationShema.createAccountValidationRules.lastName;
        case 'email':
          return validationShema.createAccountValidationRules.email;
        case 'gender':
          return validationShema.createAccountValidationRules.gender;
        case 'dateOfBirth':
          return {
            required: 'Date of birth is required',
            validate: (value: Date | null) => {
              if (!value) return 'Date of birth is required';
              const today = new Date();
              const age = today.getFullYear() - value.getFullYear();
              return age >= 18 || 'You must be at least 18 years old';
            },
          };
        case 'password':
          return passwordValidationRules.password;
        case 'confirmPassword':
          return passwordValidationRules.confirmPassword;
        default:
          return {};
      }
    },
    [getValues],
  );

  // Validate specific step
  const validateStep = useCallback(
    async (step: number): Promise<boolean> => {
      const fieldsToValidate =
        stepValidationRules[step as keyof typeof stepValidationRules];

      if (!fieldsToValidate) {
        return true; // No validation needed for this step
      }

      try {
        const isValid = await trigger(fieldsToValidate as any);
        setStepValidation(prev => ({ ...prev, [step]: isValid }));

        if (isValid) {
          setCompletedSteps(prev => new Set(prev).add(step));
        } else {
          setCompletedSteps(prev => {
            const newSet = new Set(prev);
            newSet.delete(step);
            return newSet;
          });
        }

        return isValid;
      } catch (error) {
        console.error(`Validation error for step ${step}:`, error);
        return false;
      }
    },
    [trigger],
  );

  // Handle step submission
  const handleStepSubmit = useCallback(
    async (step: number, onNext?: () => void) => {
      const isStepValid = await validateStep(step);

      if (isStepValid) {
        console.log(`Step ${step} data:`, getStepData(step));
        onNext?.();
      } else {
        console.log(`Step ${step} has validation errors`);
      }
    },
    [validateStep],
  );

  // Get data for specific step
  const getStepData = useCallback(
    (step: number) => {
      const allData = getValues();

      switch (step) {
        case 1:
          return {
            firstName: allData.firstName,
            lastName: allData.lastName,
          };
        case 2:
          return {
            email: allData.email,
          };
        case 3:
          return {
            gender: allData.gender,
            dateOfBirth: allData.dateOfBirth,
          };
        default:
          return {};
      }
    },
    [getValues],
  );

  // Set data for specific field
  const setFieldValue = useCallback(
    (fieldName: keyof RegistrationFormData, value: any) => {
      setValue(fieldName, value, { shouldValidate: true });
    },
    [setValue],
  );

  // Update interests
  const updateInterests = useCallback(
    (interests: RegistrationFormData['interests']) => {
      setValue('interests', interests, { shouldValidate: true });
    },
    [setValue],
  );

  // Check if step is completed
  const isStepCompleted = useCallback(
    (step: number) => {
      return completedSteps.has(step);
    },
    [completedSteps],
  );

  // Check if step is valid
  const isStepValid = useCallback(
    (step: number) => {
      return stepValidation[step] ?? false;
    },
    [stepValidation],
  );

  // Get all form data
  const getAllFormData = useCallback(() => {
    return getValues();
  }, [getValues]);

  // Reset form
  const resetForm = useCallback(() => {
    reset();
    setCompletedSteps(new Set());
    setStepValidation({});
  }, [reset]);

  // Clear specific step
  const clearStep = useCallback(
    (step: number) => {
      const fieldsToClare =
        stepValidationRules[step as keyof typeof stepValidationRules];

      if (fieldsToClare) {
        fieldsToClare.forEach(field => {
          setValue(field as any, '');
          clearErrors(field as any);
        });

        setCompletedSteps(prev => {
          const newSet = new Set(prev);
          newSet.delete(step);
          return newSet;
        });

        setStepValidation(prev => ({ ...prev, [step]: false }));
      }
    },
    [setValue, clearErrors],
  );

  // Auto-validate when form data changes
  useEffect(() => {
    // Re-validate completed steps when data changes
    completedSteps.forEach(step => {
      validateStep(step);
    });
  }, [watchedValues, completedSteps, validateStep]);

  return {
    // React Hook Form methods
    control,
    handleSubmit,
    errors,
    isValid,
    trigger,
    watch,
    setValue,
    getValues,

    // Custom methods
    validateStep,
    handleStepSubmit,
    getStepData,
    setFieldValue,
    updateInterests,
    isStepCompleted,
    isStepValid,
    getAllFormData,
    resetForm,
    clearStep,
    getFieldValidationRules,

    // State
    completedSteps: Array.from(completedSteps),
    stepValidation,
    watchedValues,
  };
};
