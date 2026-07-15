import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { loginUser, registerUser, verifyOtpCode, clearAuthError } from "../features/auth/authSlice";

function Auth() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    // Redux auth states
    const { user, isAuthenticated, loading, error } = useSelector((state) => state.auth);

    // Navigation redirect target (e.g. redirected from cart/product details)
    const from = location.state?.from?.pathname || "/";
    const actionRequired = location.state?.action || ""; // matches "buy" or "pay"

    // Component states
    const [mode, setMode] = useState("login"); // "login" | "register" | "verify"
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [otpCode, setOtpCode] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [localError, setLocalError] = useState("");

    // Clear redux errors on transition
    useEffect(() => {
        dispatch(clearAuthError());
        setLocalError("");
    }, [mode, dispatch]);

    // If user is already authenticated and verified, redirect away
    useEffect(() => {
        if (isAuthenticated && user?.isVerified) {
            navigate(from, { replace: true });
        } else if (user && !user.isVerified) {
            setMode("verify"); // Automatically send to verification mode if user logged in but unverified
        }
    }, [isAuthenticated, user, navigate, from]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setSuccessMessage("");
        setLocalError("");

        if (!email || !password) {
            setLocalError("Please fill out all fields.");
            return;
        }

        const result = await dispatch(loginUser(email, password));
        if (result.success) {
            if (result.isVerified) {
                setSuccessMessage("Login successful!");
                setTimeout(() => navigate(from, { replace: true }), 1000);
            } else {
                setMode("verify");
                setSuccessMessage("Verification required. An OTP has been simulated.");
            }
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setSuccessMessage("");
        setLocalError("");

        if (!name || !email || !password) {
            setLocalError("Please fill out all fields.");
            return;
        }
        if (password.length < 6) {
            setLocalError("Password must be at least 6 characters.");
            return;
        }

        const result = await dispatch(registerUser(name, email, password));
        if (result.success) {
            setSuccessMessage("Registration successful! Code sent.");
            setMode("verify");
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setSuccessMessage("");
        setLocalError("");

        if (!otpCode) {
            setLocalError("Please enter the verification code.");
            return;
        }

        const result = await dispatch(verifyOtpCode(otpCode));
        if (result.success) {
            setSuccessMessage("Account successfully verified! Redirecting...");
            setTimeout(() => navigate(from, { replace: true }), 1200);
        } else {
            setLocalError(result.error || "Verification failed");
        }
    };

    return (
        <div className="auth-page-container">
            <div className="auth-card">

                {actionRequired && (
                    <div className="auth-alert-banner">
                        <i className="fa-solid fa-circle-info"></i>
                        <span>
                            {actionRequired === "buy"
                                ? "Please sign in and verify your account to buy products."
                                : "Verification is required to proceed with order payment."}
                        </span>
                    </div>
                )}

                <div className="auth-header">
                    <i className="fa-solid fa-shield-halved auth-brand-icon"></i>
                    <h2>
                        {mode === "login" && "Welcome Back"}
                        {mode === "register" && "Create Account"}
                        {mode === "verify" && "Verify Account"}
                    </h2>
                    <p className="auth-subtext">
                        {mode === "login" && "Enter your credentials to access your E-Shop account"}
                        {mode === "register" && "Sign up today to start purchasing premium products"}
                        {mode === "verify" && `We've simulated an OTP code sent to your email`}
                    </p>
                </div>

                {/* Info Messages */}
                {successMessage && (
                    <div className="alert alert-success">
                        <i className="fa-solid fa-circle-check"></i>
                        <span>{successMessage}</span>
                    </div>
                )}

                {(error || localError) && (
                    <div className="alert alert-error">
                        <i className="fa-solid fa-triangle-exclamation"></i>
                        <span>{error || localError}</span>
                    </div>
                )}

                {/* Login Form */}
                {mode === "login" && (
                    <form onSubmit={handleLogin} className="auth-form">
                        <div className="form-group">
                            <label htmlFor="login-email">Email Address</label>
                            <div className="input-wrapper">
                                <i className="fa-regular fa-envelope input-icon"></i>
                                <input
                                    id="login-email"
                                    type="email"
                                    placeholder="demo@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="login-password">Password</label>
                            <div className="input-wrapper">
                                <i className="fa-solid fa-lock input-icon"></i>
                                <input
                                    id="login-password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="demo-credentials-tip">
                            <strong>Demo Tip:</strong> Enter password of 6+ chars. Use <code>verified@example.com</code> for instant verified status, or any other email to test the verification OTP screen.
                        </div>

                        <button type="submit" className="btn btn-primary auth-submit-btn" disabled={loading}>
                            {loading ? <span className="auth-spinner"></span> : "Sign In"}
                        </button>

                        <div className="auth-footer-toggle">
                            Don't have an account?{" "}
                            <button type="button" onClick={() => setMode("register")}>
                                Sign Up
                            </button>
                        </div>
                    </form>
                )}

                {/* Registration Form */}
                {mode === "register" && (
                    <form onSubmit={handleRegister} className="auth-form">
                        <div className="form-group">
                            <label htmlFor="reg-name">Full Name</label>
                            <div className="input-wrapper">
                                <i className="fa-regular fa-user input-icon"></i>
                                <input
                                    id="reg-name"
                                    type="text"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="reg-email">Email Address</label>
                            <div className="input-wrapper">
                                <i className="fa-regular fa-envelope input-icon"></i>
                                <input
                                    id="reg-email"
                                    type="email"
                                    placeholder="john@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="reg-password">Password</label>
                            <div className="input-wrapper">
                                <i className="fa-solid fa-lock input-icon"></i>
                                <input
                                    id="reg-password"
                                    type="password"
                                    placeholder="Minimum 6 characters"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary auth-submit-btn" disabled={loading}>
                            {loading ? <span className="auth-spinner"></span> : "Create & Send OTP"}
                        </button>

                        <div className="auth-footer-toggle">
                            Already have an account?{" "}
                            <button type="button" onClick={() => setMode("login")}>
                                Sign In
                            </button>
                        </div>
                    </form>
                )}

                {/* Verification/OTP Form */}
                {mode === "verify" && (
                    <form onSubmit={handleVerify} className="auth-form">
                        <div className="verification-details-hint">
                            We've registered your user profile. To checkout or add products, verify your email: <strong>{user?.email}</strong>.
                        </div>

                        <div className="form-group">
                            <label htmlFor="otp-code">Enter 6-Digit OTP Code</label>
                            <div className="input-wrapper">
                                <i className="fa-solid fa-key input-icon"></i>
                                <input
                                    id="otp-code"
                                    type="text"
                                    placeholder="123456"
                                    value={otpCode}
                                    onChange={(e) => setOtpCode(e.target.value)}
                                    maxLength={6}
                                    required
                                />
                            </div>
                        </div>

                        <div className="demo-credentials-tip text-center">
                            Enter the demo verification code: <kbd>123456</kbd>
                        </div>

                        <button type="submit" className="btn btn-primary auth-submit-btn" disabled={loading}>
                            {loading ? <span className="auth-spinner"></span> : "Verify & Activate Account"}
                        </button>

                        <div className="auth-footer-toggle">
                            Entered wrong details?{" "}
                            <button type="button" onClick={() => navigate("/login")}>
                                Change Account / Sign Out
                            </button>
                        </div>
                    </form>
                )}

            </div>
        </div>
    );
}

export default Auth;
