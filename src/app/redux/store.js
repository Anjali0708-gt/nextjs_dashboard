import {configureStore} from '@reduxjs/toolkit'
import cartSlice from './Slice.js'

export const store =configureStore({
    reducer:{
      
        cart:cartSlice,
    }
    
})
