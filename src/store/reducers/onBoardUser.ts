import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OnBoardUserPayload {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  dob?: string;
  phoneVerified: boolean;
  active?: boolean;
  role?: string;
  createdAt?: string;
  updatedAt?: string;
  isRegistrationComplete: boolean;
  uniqueCode?: string;
  isLimitCrossed?: boolean;
  userRegistrationNo?: number;
  aiSearchCount?: number;
  token?: string;
}

const initialState: OnBoardUserPayload = {
  id: 0,
  email: '',
  firstName: '',
  lastName: '',
  phoneNumber: '',
  dob: '',
  phoneVerified: false,
  active: false,
  role: '',
  createdAt: '',
  updatedAt: '',
  isRegistrationComplete: false,
  uniqueCode: '',
  isLimitCrossed: false,
  userRegistrationNo: 0,
  aiSearchCount: 0,
  token: undefined,
};

export const onBoardUser = createSlice({
  name: 'onBoardUser',
  initialState,
  reducers: {
    setOnBoardUser: (state, action: PayloadAction<OnBoardUserPayload>) => {
      return action.payload;
    },

    resetOnBoardUser: () => {
      return initialState;
    },
  },
});

export const { setOnBoardUser, resetOnBoardUser } = onBoardUser.actions;
export default onBoardUser.reducer;
