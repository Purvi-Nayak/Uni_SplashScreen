import { ReactNode } from 'react';
import { ViewStyle } from 'react-native';

export interface StepperFormProps {
  // Number of total steps (dynamic)
  steps: number;

  // Children can be JSX or function that receives currentStep
  children:
    | ReactNode
    | ((
        currentStep: number,
        onNext: () => void,
        onFinish: () => void,
        onSkip: () => void,
      ) => ReactNode);

  // Callbacks
  onStepChange?: (step: number) => void;
  onFinish?: () => void;
  onBackFromFirstStep?: () => void;
  onSkip?: (skippedStep: number, nextStep: number) => void; // Updated to include step info
  onBack?(): void; // New callback for back button

  // UI Configuration
  showBackButton?: boolean;
  showProgress?: boolean;
  showSkipButton?: boolean; // Control skip button visibility

  // Style overrides
  containerStyle?: ViewStyle;
  progressBarStyle?: ViewStyle;
}

// Props that child components will receive
export interface StepperChildProps {
  page?: number;
  onNext?: () => void;
  onFinish?: () => void;
  onSkip?: () => void;
  isLastStep?: boolean;
}
