import  {createSlice } from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name:"cart",
    initialState:[],
    reducers:{
       AddItem:(state,action) =>{
        let existItem = state.find((item)=> item.id === action.payload.id)
    if(existItem) {
        return state.map((item)=> (item.id === action.payload.id?{...item, qty:item.qty+1}: item))
    }else{
        state.push(action.payload)
    }
       },
       Removeitem:(state, action)=> {
        return state.filter((item)=> item.id !== action.payload)
       },
       Increamentqty:(state, action) => {
        return state.map((item)=> (item.id === action.payload?{...item, qty:item.qty+1}: item))
       },
       Decreamentqty:(state, action) => {
        return state.map((item)=> (item.id === action.payload?{...item, qty:item.qty-1}: item))
       }


    }
    // reducer are helping us to remove or add data 
})

export const {AddItem, Removeitem, Increamentqty, Decreamentqty} = cartSlice.actions
export default cartSlice.reducer