import { createSlice } from "@reduxjs/toolkit";


const wishlistSlice=createSlice({

    name:"wishlist",
    initialState:{
        wishlist:[]
    },
    reducers:{
        addToWishList:(state,action)=>{
            state.wishlist.push(action.payload)
        },
        removeWishlist:(state,action)=>{
            state.wishlist=state.wishlist.filter(item=>item.id!==action.payload)
        }
    }
})
export const{addToWishList,removeWishlist}=wishlistSlice.actions
export default wishlistSlice.reducer