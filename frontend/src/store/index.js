import { createSlice, configureStore } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: sessionStorage.getItem("id") || "",
    isLoggedIn: !!sessionStorage.getItem("id"),
  },

  reducers: {
    login(state) {
      state.isLoggedIn = true;
      state.user = sessionStorage.getItem("id");
    },

    logout(state) {
      state.isLoggedIn = false;
      state.user = "";
      sessionStorage.clear();
    },
  },
});

const store = configureStore({
  reducer: authSlice.reducer,
});

export default store;
export const authActions = authSlice.actions;