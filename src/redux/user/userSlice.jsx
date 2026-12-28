import { createSlice } from "@reduxjs/toolkit";

const userState = {
    username: "Sabry",
};

const userSlice = createSlice({
    name: "user",
    initialState:userState,
    reducers: {
        updateName(state, action){
            state.username = action.payload
        }
    }
});

export const {updateName} = userSlice.actions;


export default userSlice.reducer;