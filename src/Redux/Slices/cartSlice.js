import { createSlice } from "@reduxjs/toolkit";

const CartSlice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        addtocart:((state,action)=>{
            const exstingcart=state.find((item)=>{
                return item.id=== action.payload.id
            })
            if(exstingcart){
                exstingcart.quantity +=1
            }else{
                state.push({
                    ...action.payload,
                    quantity :1
                })
            }
        }),
        RemoveFromCart:((state,action)=>{
            return state.filter((item)=>{
                return item.id !== action.payload
            })
        }),
        increaseQty:((state,action)=>{
            const product=state.find((item)=>{
                return item.id === action.payload
            })
            if(product){
                product.quantity +=1
            }
        }),decreaseQty:((state,action)=>{
            const pr=state.find((item)=>{
                return item.id===action.payload
            })
            if(pr){
                pr.quantity-=1
            }
        })
       


    }

})
export default CartSlice.reducer
export const{addtocart,RemoveFromCart}=CartSlice.actions