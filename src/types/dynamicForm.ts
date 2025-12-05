export type FieldType =
  | 'dateOfBirth'
  | 'firstLast'
  | 'email'
  | 'gender'
  | 'college'
  | 'graduationYear'
  | 'major'
  | 'extraCurricular'
  | 'bio'
  | 'profileImage'
  | 'relationshipStatus'
  | 'password'
  | 'location';

export interface StepConfig {
  id: string;
  title?: string;
  description?: string;
  component: FieldType;
  required: boolean;
  showSkip?: boolean;
  showBack?: boolean;
}

export interface DynamicFormConfig {
  steps: StepConfig[];
  onComplete: (data: any) => void;
  onStepChange?: (step: number, data: any) => void;
  initialData?: any;
}
