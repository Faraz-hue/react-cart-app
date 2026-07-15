import { createSlice } from "@reduxjs/toolkit";

// Load initial state from LocalStorage if available
const savedUser = JSON.parse(localStorage.getItem("eshop_user"));
const savedIsAuthenticated = JSON.parse(localStorage.getItem("eshop_isAuthenticated")) || false;

const initialState = {
    user: savedUser, // user profile { name, email, isVerified }
    isAuthenticated: savedIsAuthenticated,
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        loginSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.isAuthenticated = true;
            localStorage.setItem("eshop_user", JSON.stringify(action.payload));
            localStorage.setItem("eshop_isAuthenticated", JSON.stringify(true));
        },
        loginFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        registerStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        registerSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.error = null;
            // Note: user registered is not yet verified.
            localStorage.setItem("eshop_user", JSON.stringify(action.payload));
        },
        registerFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        verifyUserSuccess: (state) => {
            if (state.user) {
                state.user.isVerified = true;
                state.isAuthenticated = true;
                localStorage.setItem("eshop_user", JSON.stringify(state.user));
                localStorage.setItem("eshop_isAuthenticated", JSON.stringify(true));
            }
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.error = null;
            localStorage.removeItem("eshop_user");
            localStorage.removeItem("eshop_isAuthenticated");
        },
        clearAuthError: (state) => {
            state.error = null;
        }
    }
});

export const {
    loginStart,
    loginSuccess,
    loginFailure,
    registerStart,
    registerSuccess,
    registerFailure,
    verifyUserSuccess,
    logout,
    clearAuthError
} = authSlice.actions;

export const loginUser = (email, password) => async (dispatch) => {
    dispatch(loginStart());
    try {
        await new Promise((resolve) => setTimeout(resolve, 800));
        if (password.length >= 6) {
            const isVerified = email === "verified@example.com" ? true : false;
            const name = email.split("@")[0];
            dispatch(loginSuccess({
                email,
                name: name.charAt(0).toUpperCase() + name.slice(1),
                isVerified: isVerified
            }));
            return { success: true, isVerified };
        } else {
            throw new Error("Password must be at least 6 characters.");
        }
    } catch (err) {
        dispatch(loginFailure(err.message));
        return { success: false, error: err.message };
    }
};

export const registerUser = (name, email, password) => async (dispatch) => {
    dispatch(registerStart());
    try {
        await new Promise((resolve) => setTimeout(resolve, 800));

        if (name && email && password.length >= 6) {

            const newUser = {
                name,
                email,
                isVerified: false
            };
            dispatch(registerSuccess(newUser));
            return { success: true };
        } else {
            throw new Error("Invalid submission. Password must be 6+ chars.");
        }
    } catch (err) {
        dispatch(registerFailure(err.message));
        return { success: false, error: err.message };
    }
};

export const verifyOtpCode = (code) => async (dispatch) => {
    try {
        await new Promise((resolve) => setTimeout(resolve, 600));
        if (code === "123456" || code === "1234") {
            dispatch(verifyUserSuccess());
            return { success: true };
        } else {
            throw new Error("Invalid code. Please enter '123456' for demo verification.");
        }
    } catch (err) {
        return { success: false, error: err.message };
    }
};

export default authSlice.reducer;
