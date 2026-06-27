import { configureStore } from "@reduxjs/toolkit";
import favoriteReducer from "../features/favoriteSlice";
import authReducer from "../features/authSlice";

export default configureStore({
  reducer: {
    favorites: favoriteReducer,
    auth: authReducer,
  },
});