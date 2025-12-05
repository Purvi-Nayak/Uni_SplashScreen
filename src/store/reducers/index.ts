import { combineReducers } from '@reduxjs/toolkit';
import themeSlice from './themeSlice';
import isGetStart from './isGeStart';
import onBoardUser from './onBoardUser';

export const reducers = combineReducers({
  theme: themeSlice,
  isGetStart,
  onBoardUser,
});
