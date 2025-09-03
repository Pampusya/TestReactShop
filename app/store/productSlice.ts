import { createSlice} from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product, Comment } from "../types";
import { load, save } from "../lib/storage";
import { seedProductsById } from "../seed";

type State = {
  items: Record<string, Product>;
};

const initial: State = {
  items: load<Record<string, Product>>(seedProductsById),
};

const slice = createSlice({
  name: "products",
  initialState: initial,
  reducers: {
    addProduct(state, action: PayloadAction<Product>) {
      state.items[action.payload.id] = action.payload;
      save(state.items);
    },
    updateProduct(state, action: PayloadAction<Product>) {
      state.items[action.payload.id] = action.payload;
      save(state.items);
    },
    deleteProduct(state, action: PayloadAction<string>) {
      delete state.items[action.payload];
      save(state.items);
    },
    addComment(
      state,
      action: PayloadAction<{ productId: string; comment: Comment }>
    ) {
      const p = state.items[action.payload.productId];
      if (p) {
        p.comments.push(action.payload.comment);
        save(state.items);
      }
    },
    deleteComment(
      state,
      action: PayloadAction<{ productId: string; commentId: string }>
    ) {
      const p = state.items[action.payload.productId];
      if (p) {
        p.comments = p.comments.filter((c) => c.id !== action.payload.commentId);
        save(state.items);
      }
    },
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
  addComment,
  deleteComment,
} = slice.actions;

export default slice.reducer;

import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from ".";

const selectItemsObj = (s: RootState) => s.products.items;

export const selectAllProducts = createSelector(
  [selectItemsObj],
  (items) => Object.values(items)
);

export const selectProductById = (s: RootState, id: string) =>
  s.products.items[id];