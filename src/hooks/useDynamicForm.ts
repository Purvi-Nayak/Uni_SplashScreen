import { useState, useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { DynamicFormConfig } from '../types/dynamicForm';
import { getFieldValidationRules } from '../utils/formValidationRules';

export const useDynamicForm = (config: DynamicFormConfig) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(config.initialData || {});

  const currentStepConfig = useMemo(
    () => config.steps[currentStep],
    [config.steps, currentStep],
  );

  const form = useForm({
    defaultValues: formData,
    mode: 'onChange',
  });

  const isLastStep = currentStep === config.steps.length - 1;
  const isFirstStep = currentStep === 0;

  // Get all watched values for real-time validation
  const watchedValues = form.watch();

  // Validate current step fields
  const validateCurrentStep = useCallback(async () => {
    const stepFields = getStepFields(currentStepConfig?.component);
    const fieldsToValidate = stepFields.filter(field => field !== undefined);

    if (fieldsToValidate.length === 0) return true;

    const isValid = await form.trigger(fieldsToValidate);
    return isValid;
  }, [form, currentStepConfig]);

  // Get step fields based on component type
  const getStepFields = (componentType: string) => {
    switch (componentType) {
      case 'dateOfBirth':
        return ['dateOfBirth'];
      case 'firstLast':
        return ['firstName', 'lastName'];
      case 'email':
        return ['email'];
      case 'gender':
        return ['gender', 'pronouns'];
      case 'college':
        return []; // No required fields - optional
      case 'graduationYear':
        return []; // No required fields - optional
      case 'major':
        return []; // No required fields - optional
      case 'extraCurricular':
        return ['extraCurricular'];
      case 'bio':
        return ['bio'];
      case 'profileImage':
        return ['profileImage'];
      case 'relationshipStatus':
        return []; // No required fields - optional
      case 'password':
        return ['password', 'confirmPassword'];
      case 'location':
        return ['location'];
      default:
        return [];
    }
  };

  // Handle step submission with validation
  const handleStepSubmit = useCallback(
    async (stepIndex: number, onNext?: () => void) => {
      const isValid = await validateCurrentStep();

      if (isValid) {
        const stepData = form.getValues();
        const newFormData = { ...formData, ...stepData };
        setFormData(newFormData);

        if (isLastStep) {
          config.onComplete(newFormData);
          return true;
        } else {
          const nextStep = currentStep + 1;
          setCurrentStep(nextStep);
          config.onStepChange?.(nextStep, newFormData);
          console.log(
            'Moving to step:',
            nextStep,
            'Component:',
            config.steps[nextStep]?.component,
          );
          return true;
        }
      } else {
        // Force show errors
        const stepFields = getStepFields(currentStepConfig?.component);
        await form.trigger(stepFields);
        return false;
      }
    },
    [
      form,
      formData,
      currentStep,
      isLastStep,
      config,
      validateCurrentStep,
      currentStepConfig,
    ],
  );

  // Handle skip functionality
  const handleSkip = useCallback(() => {
    const stepData = form.getValues();
    const newFormData = { ...formData, ...stepData };
    setFormData(newFormData);

    if (isLastStep) {
      config.onComplete(newFormData);
    } else {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      config.onStepChange?.(nextStep, newFormData);
      console.log(
        'Skipping to step:',
        nextStep,
        'Component:',
        config.steps[nextStep]?.component,
      );
    }
  }, [form, formData, currentStep, isLastStep, config]);

  const goToNextStep = useCallback(async () => {
    return await handleStepSubmit(currentStep);
  }, [handleStepSubmit, currentStep]);

  const goToPreviousStep = useCallback(() => {
    if (!isFirstStep) {
      const stepData = form.getValues();
      const newFormData = { ...formData, ...stepData };
      setFormData(newFormData);

      const prevStep = currentStep - 1;
      setCurrentStep(prevStep);
      config.onStepChange?.(prevStep, newFormData);
      console.log(
        'Going back to step:',
        prevStep,
        'Component:',
        config.steps[prevStep]?.component,
      );
    }
  }, [currentStep, isFirstStep, config, formData, form]);

  return {
    form,
    currentStep,
    currentStepConfig,
    isLastStep,
    isFirstStep,
    totalSteps: config.steps.length,
    formData,
    watchedValues,
    goToNextStep,
    goToPreviousStep,
    handleStepSubmit,
    handleSkip,
    getFieldValidationRules,
    validateCurrentStep,
  };
};
