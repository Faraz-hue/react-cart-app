import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const { darkMode, toggleTheme } = useTheme();

    // Calculate total quantity of items in the cart
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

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