import { createSlice } from "@reduxjs/toolkit";

const listSlice = createSlice ({
    name:'list',
    initialState:{
        count: 0,
    },
    reducers:{
        setListCount:(state, action) =>{
            state.count = action.payload
        },
    }
})

export const {setListCount} = listSlice.actions;
export default listSlice.reducer;