import { configureStore } from "@reduxjs/toolkit"

import userSlice from "./Slices/authSlice"
import CartSlice from "./Slices/cartSlice"

const store=configureStore({
    reducer:{
        USER:userSlice,
        cart:CartSlice
    }
})
export default store;