import { configureStore } from "@reduxjs/toolkit";


import wishlistReducer from './Slices/wishlistSlice'

import cartReducer from './Slices/cartSlice'

 const store =  configureStore({
  reducer:{
    wishlist:wishlistReducer,
    cart:cartReducer
  }

 })

 export default store