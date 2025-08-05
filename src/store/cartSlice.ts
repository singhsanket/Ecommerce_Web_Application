import { createSlice } from "@reduxjs/toolkit";

interface CartItem {
  id: number;
  price: number;
  quantity: number;
  // add other properties as needed, e.g. name, price, quantity, etc.
}

interface CartState {
  cartItems: CartItem[];
  totalQuantity: number;
  totalPrice: number;
}

const initialState: CartState = {
  cartItems: [], //stores the total cart items in the cart page
  totalQuantity: 0, //handles the total quantity of the items
  totalPrice: 0, //collect the total price of the total item purchase
};

//this function will handle ther cart logic
const cartSlice = createSlice({
  name: "cart", //name of my cart
  initialState, //initial condition of the cart
  reducers: {
    // Add your reducer functions here

    //add to cart function
    addToCart(state, action) {
      const item = action.payload;
      const existing = state.cartItems.find((i) => i.id === item.id);
      if (existing) {
        existing.quantity++;
      } else {
        state.cartItems.push({ ...item, quantity: 1 });
      }
      state.totalQuantity++;
      state.totalPrice += item.price;
    },

    //remove the item from the cart
    removeCartItems(state, action) {
      const id= action.payload;
      const product = state.cartItems.find((i) => i.id === id);
      if (product) {
        state.totalQuantity -=product.quantity;
        state.totalPrice -= product.quantity * product.price;
        state.cartItems = state.cartItems.filter((p) => p.id !== product.id);
      }
    },

    //increse the quantity of the items
    increaseQty(state, action) {
      const id = action.payload;
      const item = state.cartItems.find((i) => i.id === id);
      if (item) {
        item.quantity++;
        state.totalQuantity++;
        state.totalPrice += item.price;
      }
    },

    //decrement price
    decrementQty(state, action) {
      const id = action.payload;
      const item = state.cartItems.find((i) => i.id === id);
      if (item && item.quantity > 1) {
        item.quantity--;
        state.totalQuantity--;
        state.totalPrice -= item.price;
      } else if (item && item.quantity === 1) {
        //if the quantity of the products is 1 then remove from the acart
        state.cartItems = state.cartItems.filter((i) => i.id !== id);
        state.totalQuantity--;
        state.totalPrice -= item.price;
      }
    },

    //reset the cart items
    resetCart(state) {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const {
  addToCart,
  removeCartItems,
  increaseQty,
  decrementQty,
  resetCart,
} = cartSlice.actions;

export default cartSlice.reducer;
