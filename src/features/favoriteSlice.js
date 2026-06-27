import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  books: [],
};

const favoriteSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addBook: (state, action) => {
      const exists = state.books.find(b => b.id === action.payload.id);
      if (!exists) {
        state.books.push(action.payload);
      }
    },

    removeBook: (state, action) => {
      state.books = state.books.filter(b => b.id !== action.payload);
    },
  },
});

export const { addBook, removeBook } = favoriteSlice.actions;
export default favoriteSlice.reducer;