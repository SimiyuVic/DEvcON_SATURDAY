import { configureStore } from "@reduxjs/toolkit";
import prodRoute from "./prodRoute.js";
import authSlice from "./auth.js";

const store = configureStore({
    reducer: {
        prod: prodRoute,
        auth: authSlice,
    }
});

export default store;