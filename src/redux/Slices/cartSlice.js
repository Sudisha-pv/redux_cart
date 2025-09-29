import { createSlice } from "@reduxjs/toolkit";


 const cartSlice=createSlice ({
  name:'cart',
  initialState:[],
  reducers:{
    //actions
    addToCart:(state,action)=>{
      const product = action.payload
      console.log(product);
      
      const existinProduct = state.find((item)=>item.id===product.id)
      if(existinProduct){
       existinProduct.quantity+=1;
       existinProduct
      }
      else{
        state.push({...product,quantity:1,taotalPrice:product.price})
      }
    },
    deleteFromCart:(state,action)=>{
      return state.filter((item)=>item.id!==action.payload)
    },
    incrementCart: (state, action) => {
      const existinProduct = state.find((item )=> item.id == action.payload);
      if (existinProduct) {
        existinProduct.quantity++;
        existinProduct.taotalPrice=existinProduct.quantity*existinProduct.price
      }
    },
    decrementCart: (state, action) => {
      const existinProduct = state.find((item) => item.id == action.payload);
      if (existinProduct && existinProduct.quantity>1) {
        existinProduct.quantity--;
        existinProduct.taotalPrice=existinProduct.quantity*existinProduct.price
      }
    },

  }
 })

 export const {addToCart,deleteFromCart,incrementCart,decrementCart}=cartSlice.actions
 export default cartSlice.reducer