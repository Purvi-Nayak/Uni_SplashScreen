import React, {
  memo,
  useState,
  useCallback,
  cloneElement,
  ReactElement,
  useImperativeHandle,
  forwardRef,
} from 'react';
import { View, TouchableOpacity } from 'react-native';
import { colors, Icon } from '@assets';
import { Text } from '@components';
import { useStyles } from './styles';
import { StepperFormProps } from './types';
import { responsive } from '@utils';

const StepperForm = forwardRef<any, StepperFormProps>(
  (
    {
      steps = 4,
      children,
      onStepChange,
      onFinish,
      onBackFromFirstStep,
      onSkip,
      onBack, // Add this prop
      containerStyle,
      progressBarStyle,
    },
    ref
  ) => {
    const styles = useStyles();
    const [currentStep, setCurrentStep] = useState(1);
    const [completedSteps, setCompletedSteps] = useState(0);
    const { width } = responsive;

    const progressPercentage = (completedSteps / steps) * 100;

    // Expose methods to parent component
    useImperativeHandle(ref, () => ({
      goToStep: (step: number) => {
        setCurrentStep(step);
        setCompletedSteps(step - 1);
      },
      getCurrentStep: () => currentStep,
      getCompletedSteps: () => completedSteps,
    }));

    // Define which steps have skip functionality
    const stepsWithSkip: number[] = []; // Remove skip from stepper - will be handled in individual components

    const shouldShowSkip = stepsWithSkip.includes(currentStep);

    // Function to go to next step (will be passed to children)
    const goToNext = useCallback(() => {
      if (currentStep < steps) {
        setCompletedSteps(prev => prev + 1);
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        onStepChange?.(nextStep);
      }
    }, [currentStep, steps, onStepChange]);

    // Function to finish (will be passed to children)
    const finish = useCallback(() => {
      setCompletedSteps(steps);
      onFinish?.();
    }, [onFinish, steps]);

    // Function to skip current step
    const skipCurrentStep = useCallback(() => {
      if (currentStep < steps) {
        // Mark current step as completed (skipped counts as completed)
        setCompletedSteps(prev => prev + 1);

        // Move to next step
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        onStepChange?.(nextStep);

        // Call skip callback if provided
        onSkip?.(currentStep, nextStep);
      } else {
        // If skipping the last step, mark as completed and finish
        setCompletedSteps(steps);
        onFinish?.();
        onSkip?.(currentStep, currentStep);
      }
    }, [currentStep, steps, onStepChange, onSkip, onFinish]);

    // MODIFIED: Enhanced handleBack function
    const handleBack = useCallback(() => {
      if (currentStep === 1) {
        onBackFromFirstStep?.();
      } else {
        setCompletedSteps(prev => Math.max(0, prev - 1));
        const prevStep = currentStep - 1;
        setCurrentStep(prevStep);

        // NEW: Call the back handler from parent if provided
        if (onBack) {
          onBack();
        } else {
          // Default behavior - just notify about step change
          onStepChange?.(prevStep);
        }
      }
    }, [currentStep, onStepChange, onBackFromFirstStep, onBack]);

    // Clone children and pass step functions as props
    const renderChildren = () => {
      if (typeof children === 'function') {
        // Pass onSkip only if current step should have skip
        const skipFunction: () => void = shouldShowSkip
          ? skipCurrentStep
          : () => {};
        return children(currentStep, goToNext, finish, skipFunction);
      }

      return React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          const props: any = {
            page: currentStep,
            onNext: goToNext,
            onFinish: finish,
            isLastStep: currentStep === steps,
          };

          // Only add onSkip if current step should have it
          if (shouldShowSkip) {
            props.onSkip = skipCurrentStep;
          }

          return cloneElement(child as ReactElement, props);
        }
        return child;
      });
    };

    return (
      <View style={[styles.container, containerStyle]}>
        {/* Header with Back and Skip */}
        <View style={styles.header}>
          <View style={styles.headerContainer}>
            {/* Back Icon */}
            <TouchableOpacity style={styles.backIcon} onPress={handleBack}>
              <Icon.BackBrowserIcon
                width={width(3)}
                height={width(3)}
                color={colors.white}
              />
            </TouchableOpacity>

            {/* Skip Button - Only show for specific steps */}
            {shouldShowSkip && (
              <TouchableOpacity onPress={skipCurrentStep}>
                <Text label="Skip" style={styles.skipText} />
              </TouchableOpacity>
            )}
          </View>

          {/* Progress Bar */}
          <View style={[styles.progressBarContainer, progressBarStyle]}>
            <View style={styles.progressBarBg} />
            <View
              style={[
                styles.progressBarFill,
                { width: `${progressPercentage}%` },
              ]}
            />
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>{renderChildren()}</View>
      </View>
    );
  }
);

StepperForm.displayName = 'StepperForm';

export default memo(StepperForm);
