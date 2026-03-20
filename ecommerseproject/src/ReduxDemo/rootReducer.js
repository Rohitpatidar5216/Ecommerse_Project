import { createReducer,createAction } from "@reduxjs/toolkit";
const login = createAction('login')
const logout = createAction('logout')

const initialState = { isAuthenticated: false };

export const rootReducer = createReducer(initialState, (builder) => {
  builder
  .addCase(login, (state,action) => {
    state.isAuthenticated = true;
  })
  .addCase(logout, (state,action) => {
    state.isAuthenticated = false;
  })
});
