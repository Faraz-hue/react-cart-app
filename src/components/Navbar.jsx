import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useTheme } from "../context/ThemeContext";
import { logout } from "../features/auth/authSlice";

function Navbar() {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItems);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const { darkMode, toggleTheme } = useTheme();

    // Calculate total quantity of items in the cart
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <header className="navbar-header">
            <nav className="navbar">
                <div className="navbar-logo">
                    <Link to="/" className="logo-link">
                        <i className="fa-solid fa-bag-shopping logo-icon"></i>
                        <span className="logo-text">E-Shop</span>
                    </Link>
                </div>

                <div className="navbar-links">
                    <Link to="/" className="nav-link">
                        <i className="fa-solid fa-house"></i>
                        <span>Home</span>
                    </Link>

                    <Link to="/cart" className="nav-link cart-link">
                        <div className="cart-icon-wrapper">
                            <i className="fa-solid fa-cart-shopping"></i>
                            {totalItems > 0 && (
                                <span className="cart-badge">{totalItems}</span>
                            )}
                        </div>
                        <span>Cart</span>
                    </Link>

                    {isAuthenticated && user?.isVerified ? (
                        <div className="user-profile-menu">
                            <div className="user-profile-info" title={`${user.name} (${user.email})`}>
                                <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                                <span className="user-name">{user.name}</span>
                                <i className="fa-solid fa-circle-check profile-verified-badge" title="Verified Account"></i>
                            </div>
                            <button
                                className="logout-btn"
                                onClick={handleLogout}
                                aria-label="Log out"
                                title="Sign Out"
                            >
                                <i className="fa-solid fa-arrow-right-from-bracket"></i>
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="nav-link-login-btn">
                            <i className="fa-solid fa-circle-user"></i>
                            <span>Sign In</span>
                        </Link>
                    )}

                    <button
                        className="theme-toggle-btn"
                        onClick={toggleTheme}
                        aria-label="Toggle dark mode"
                        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {darkMode ? (
                            <i className="fa-solid fa-sun theme-icon sun-icon"></i>
                        ) : (
                            <i className="fa-solid fa-moon theme-icon moon-icon"></i>
                        )}
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;