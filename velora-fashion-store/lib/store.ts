"use client";
import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { products } from "@/lib/products";
export type CartLine = { productId:number; quantity:number; size:string; color:string };
type State = { cart:CartLine[]; wishlist:number[] };
export const MAX_CART_QUANTITY = 10;
const initialState:State = { cart:[], wishlist:[] };
const slice = createSlice({
  name:"shop", initialState,
  reducers:{
    addToCart(state, action:PayloadAction<CartLine>) {
      const product=products.find(x=>x.id===action.payload.productId);
      if(!product || !Number.isInteger(action.payload.quantity) || action.payload.quantity<1) return;
      if(!product.sizes.includes(action.payload.size) || !product.colors.includes(action.payload.color)) return;
      const line = state.cart.find(x=>x.productId===action.payload.productId && x.size===action.payload.size && x.color===action.payload.color);
      if(line) line.quantity=Math.min(MAX_CART_QUANTITY,line.quantity+action.payload.quantity);
      else state.cart.push({...action.payload,quantity:Math.min(MAX_CART_QUANTITY,action.payload.quantity)});
    },
    removeFromCart(state, action:PayloadAction<{productId:number;size:string;color:string}>) {
      state.cart = state.cart.filter(x=>!(x.productId===action.payload.productId && x.size===action.payload.size && x.color===action.payload.color));
    },
    setQuantity(state, action:PayloadAction<{productId:number;size:string;color:string;quantity:number}>) {
      const line=state.cart.find(x=>x.productId===action.payload.productId && x.size===action.payload.size && x.color===action.payload.color);
      if(line && Number.isFinite(action.payload.quantity)) line.quantity=Math.min(MAX_CART_QUANTITY,Math.max(1,Math.floor(action.payload.quantity)));
    },
    toggleWishlist(state, action:PayloadAction<number>) {
      if(!products.some(product=>product.id===action.payload)) return;
      state.wishlist = state.wishlist.includes(action.payload) ? state.wishlist.filter(x=>x!==action.payload) : [...state.wishlist,action.payload];
    },
    hydrate(state, action:PayloadAction<State>) { state.cart=action.payload.cart||[]; state.wishlist=action.payload.wishlist||[]; },
    clearCart(state) { state.cart=[]; }
  }
});
export const { addToCart, removeFromCart, setQuantity, toggleWishlist, hydrate, clearCart } = slice.actions;
export const store = configureStore({ reducer:{shop:slice.reducer} });
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
