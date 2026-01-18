// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit"; // to create the store
import themeReducer from "./themeSlice";
import notificationReducer from "./notificationSlice";
import userReducer from "./userSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    notifications: notificationReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;