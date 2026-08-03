import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../Service/Api.js"
export const getCart=createAsyncThunk(
  "cart/getCart",
  async()=>{

    const res = await API.get("/",{
      params:{
        userId:"6a55b542148bea515e9e3682"
      }
    });

    return res.data;
  }
);
export const addToCart=createAsyncThunk(
"cart/add",
async(productId)=>{

 const res = await API.post("/add",{

    productid:productId,
    userId:"6a55b542148bea515e9e3682"

 });

 return res.data;

});

export const removeFromCart = createAsyncThunk(
  "cart/remove",
  async (productId) => {
    const res = await API.delete(`/remove/${productId}`, {
      params: {
        userId: "6a55b542148bea515e9e3682", // same hardcoded id used elsewhere
      },
    });
    return res.data;
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
    loading: false,
  },
  reducers: {
    clearCart(state) {
      state.cartItems = [];
    },
    decreaseQuantity(state, action) {
      const id = action.payload;
      state.cartItems = state.cartItems.reduce((acc, item) => {
        const itemId = item.product?._id || item._id;
        if (itemId === id) {
          const nextQuantity = (item.quantity || 1) - 1;
          if (nextQuantity > 0) {
            acc.push({ ...item, quantity: nextQuantity });
          }
        } else {
          acc.push(item);
        }
        return acc;
      }, []);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCart.fulfilled, (state, action) => {
        state.cartItems = action.payload.cartItems;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.cartItems = action.payload.cartItems;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.cartItems = action.payload.cartItems;
      });
  },
});

export const { clearCart, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;