import { Dispatch, SetStateAction } from 'react';

interface DOBPickerProps {
  date?: Date;
  setDate?: (date: Date) => void;
  error?: string;
  label?: string;
  setError?: Dispatch<SetStateAction<any>>;
}

export type { DOBPickerProps };
