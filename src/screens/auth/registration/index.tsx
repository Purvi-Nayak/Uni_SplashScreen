import React, { useRef, useState } from 'react';
import { View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import {
  Container,
  StepperForm,
  TitleDesc,
  ButtonV2,
  FieldRenderer,
  Location,
} from '@components';

import { responsive, routes } from '@utils';
import useRegistration from './useRegistration';
import { useStyles } from './styles';

const Registration = () => {
  const navigation = useNavigation<NavigationProp<any, any>>();
  const stepperRef = useRef<any>(null);
  const styles = useStyles();
  const [showLocationStep, setShowLocationStep] = useState(false);

  const {
    currentStep,
    totalSteps,
    currentStepConfig,
    isLastStep,
    goToNextStep,
    goToPreviousStep,
    skipCurrentStep,
    submitLocationData,
  } = useRegistration();

  if (!currentStepConfig && !showLocationStep) return null;

  const handleNext = async () => {
    const success = await goToNextStep();
    return success;
  };

  const handleBack = () => {
    goToPreviousStep();
  };

  const handleSkip = () => {
    skipCurrentStep();
  };

  const handleLocationSubmit = async () => {
    try {
      await submitLocationData();
    } catch (error) {
      console.log('Error submitting location:', error);
    }
  };

  if (showLocationStep) {
    return (
      <Container header={false} keyboardAware>
        <View
          style={{
            paddingHorizontal: responsive.width(5),
            justifyContent: 'center',
            flex: 1,
          }}
        >
          <Location onSubmit={handleLocationSubmit} />
        </View>
      </Container>
    );
  }

  return (
    <Container header={false} keyboardAware>
      <View style={{ paddingHorizontal: responsive.width(5) }}>
        <StepperForm
          ref={stepperRef}
          steps={totalSteps}
          onStepChange={step => {
            console.log('Stepper step changed to:', step);
          }}
          onFinish={() => {
            setShowLocationStep(true);
          }}
          onBackFromFirstStep={() => {
            navigation.navigate(routes.auth.createAccount);
          }}
          onBack={handleBack}
        >
          {(currentStepFromStepper, onNext, onFinish, onSkip) => (
            <View style={styles.container}>
              <TitleDesc
                title={currentStepConfig.title}
                desc={currentStepConfig.description}
              />

              <View style={styles.formContainer}>
                <FieldRenderer
                  fields={currentStepConfig.fields}
                  submitButtonText={isLastStep ? 'Finish' : 'Next'}
                  onSubmit={async () => {
                    const success = await handleNext();
                    if (success) {
                      if (isLastStep) {
                        onFinish();
                      } else {
                        onNext();
                      }
                    }
                  }}
                />

                {currentStepConfig.canSkip && (
                  <View style={styles.skipContainer}>
                    <ButtonV2
                      label="Skip"
                      onPress={() => {
                        handleSkip();
                        if (isLastStep) {
                          onFinish();
                        } else {
                          onNext();
                        }
                      }}
                    />
                  </View>
                )}
              </View>
            </View>
          )}
        </StepperForm>
      </View>
    </Container>
  );
};

export default Registration;
