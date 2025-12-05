import React from 'react';
import { FieldType } from '../../../types/dynamicForm';

import ExtraCurricular from '../../molecules/createAccountMolecules/extraCurricular';

import {
  FirstLast,
  DateOfBirth,
  ProfileImage,
  RelationshipStatus,
  Password,
  Location,
  Bio,
  Major,
  GraduationYear,
  College,
  Gender,
  Email,
} from '@components';

interface ComponentRendererProps {
  componentType: FieldType;
  control: any;
  errors: any;
  handleStepSubmit: (step: number, onNext?: () => void) => Promise<boolean>;
  handleSkip: () => void;
  getFieldValidationRules: (fieldName: string) => any;
  watchedValues: any;
  currentStep: number;
  stepperStep: number;
  constantsData?: any;
}

const ComponentRenderer: React.FC<ComponentRendererProps> = ({
  componentType,
  control,
  errors,
  handleStepSubmit,
  handleSkip,
  getFieldValidationRules,
  watchedValues,
  currentStep,
  stepperStep,
  constantsData,
}) => {
  const commonProps = {
    control,
    errors,
    handleStepSubmit,
    handleSkip,
    getFieldValidationRules,
    watchedValues,
    currentStep,
    stepperStep,
    constantsData,
  };

  switch (componentType) {
    case 'dateOfBirth':
      return <DateOfBirth {...commonProps} />;

    case 'firstLast':
      return <FirstLast {...commonProps} />;

    case 'email':
      return <Email {...commonProps} />;

    case 'gender':
      return <Gender {...commonProps} />;

    case 'college':
      return <College {...commonProps} />;

    case 'graduationYear':
      return <GraduationYear {...commonProps} />;

    case 'major':
      return <Major {...commonProps} />;

    case 'extraCurricular':
      return <ExtraCurricular {...commonProps} />;

    case 'bio':
      return <Bio {...commonProps} />;

    case 'profileImage':
      return <ProfileImage {...commonProps} />;

    case 'relationshipStatus':
      return <RelationshipStatus {...commonProps} />;

    case 'password':
      return <Password {...commonProps} />;

    case 'location':
      return <Location {...commonProps} />;

    default:
      return null;
  }
};

export default ComponentRenderer;
