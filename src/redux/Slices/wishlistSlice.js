import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice  =  createSlice({
  name:'whishlist',
  initialState:[],
  reducers:{
    //action
    addToWishlist:(state,action)=>{
      console.log("current state",state);
      console.log("adding wishlist",action.payload);
      

      const existinProduct = state.find((item)=>item.id===action.payload)
      if(!existinProduct){
        state.push(action.payload)
      }
      
    },
    deleteFromWishlist:(state,action)=>{
      return state.filter((item)=>item.id!==action.payload)
    }
  }
})

export const {addToWishlist,deleteFromWishlist}=wishlistSlice.actions
export default wishlistSlice.reducer
