import React, { createContext, useContext, ReactNode } from 'react';
import { useRegistrationForm } from '@hooks';

interface RegistrationFormContextType {
  formController: ReturnType<typeof useRegistrationForm>;
}

const RegistrationFormContext =
  createContext<RegistrationFormContextType | null>(null);

interface RegistrationFormProviderProps {
  children: ReactNode;
}

export const RegistrationFormProvider: React.FC<
  RegistrationFormProviderProps
> = ({ children }) => {
  const formController = useRegistrationForm();

  return (
    <RegistrationFormContext.Provider value={{ formController }}>
      {children}
    </RegistrationFormContext.Provider>
  );
};

export const useRegistrationFormContext = () => {
  const context = useContext(RegistrationFormContext);
  if (!context) {
    throw new Error(
      'useRegistrationFormContext must be used within a RegistrationFormProvider',
    );
  }
  return context.formController;
};
