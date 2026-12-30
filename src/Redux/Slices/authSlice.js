import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import axios from "axios";


export const RegisteringUser = createAsyncThunk(
    "auth/register",
    async (UserData) => {
        const responce = await axios.post("http://localhost:3000/users", UserData);
        return responce.data
    }
)

export const LoginFetch = createAsyncThunk(
    "auth/login",
    async (loginUSerData) => {
        const responcse = await axios.get("http://localhost:3000/users")

        const user = responcse.data.find((item) => {
            return item.email === loginUSerData.email && item.password === loginUSerData.password
        });
        if (!user) {
            throw new Error("Invalid User Id")
        }
        return user

    }

)


const regsterSlice = createSlice({
    name: "auth",
    initialState: {
        user: JSON.parse(localStorage.getItem("user")) || null,
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(RegisteringUser.pending, (state) => {
            state.loading = true;
            state.error = null;
        }),
            builder.addCase(RegisteringUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            }),
            builder.addCase(RegisteringUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            }),

            builder.addCase(LoginFetch.pending, (state) => {
                state.loading = true;
                state.error = null;
            }),
            builder.addCase(LoginFetch.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            }),
            builder.addCase(LoginFetch.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message
            })
    }
})

export default regsterSlice.reducer;