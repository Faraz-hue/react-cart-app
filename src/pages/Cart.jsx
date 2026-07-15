import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import CartItem from "../components/CartItem";
import { clearCart } from "../features/cart/cartSlice";

function Cart() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const cartItems = useSelector((state) => state.cart.cartItems);
    const { user, isAuthenticated } = useSelector((state) => state.auth);

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    // Dummy values for premium shopping cart checkout feel
    const shippingFee = subtotal > 100 || subtotal === 0 ? 0 : 9.99;
    const estTax = subtotal * 0.08; // 8% estimated tax
    const totalOrder = subtotal + shippingFee + estTax;

    const handleCheckout = () => {
        if (!isAuthenticated || !user?.isVerified) {
            navigate("/login", {
                state: { from: location, action: "pay" }
            });
        } else {
            alert(`Payment of $${totalOrder.toFixed(2)} completed successfully! Verified user: ${user.name}`);
            dispatch(clearCart());
        }
    };

    return (
        <div className="cart-page-container">
            <h1 className="page-title">
                <i className="fa-solid fa-cart-shopping"></i> Shopping Cart
            </h1>

            {cartItems.length === 0 ? (
                <div className="empty-cart-state">
                    <div className="empty-cart-icon">
                        <i className="fa-solid fa-cart-flatbed-suitcases"></i>
                    </div>
                    <h2>Your cart is looking a bit light!</h2>
                    <p>Explore our premium products and find something perfect for you.</p>
                    <Link to="/" className="btn btn-primary shop-now-btn">
                        <i className="fa-solid fa-arrow-left"></i> Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="cart-content-layout">
                    {/* Cart Items List */}
                    <div className="cart-items-section">
                        <div className="cart-items-header">
                            <span>Product Details</span>
                            <button
                                className="clear-cart-btn"
                                onClick={() => dispatch(clearCart())}
                                title="Remove all items from your cart"
                            >
                                <i className="fa-regular fa-trash-can"></i> Clear Cart
                            </button>
                        </div>

                        <div className="cart-items-list">
                            {cartItems.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>

                        <div className="cart-bottom-nav">
                            <Link to="/" className="back-link">
                                <i className="fa-solid fa-arrow-left"></i> Continue Shopping
                            </Link>
                        </div>
                    </div>

                    {/* Order Summary Checkout Card */}
                    <aside className="cart-summary-section">
                        <div className="summary-card">
                            <h2 className="summary-title">Order Summary</h2>

                            <div className="summary-row">
                                <span className="summary-label">Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                                <span className="summary-value">${subtotal.toFixed(2)}</span>
                            </div>

                            <div className="summary-row">
                                <span className="summary-label">Shipping</span>
                                <span className="summary-value">
                                    {shippingFee === 0 ? "FREE" : `$${shippingFee.toFixed(2)}`}
                                </span>
                            </div>

                            <div className="summary-row">
                                <span className="summary-label">Estimated Tax (8%)</span>
                                <span className="summary-value">${estTax.toFixed(2)}</span>
                            </div>

                            {shippingFee > 0 && (
                                <div className="shipping-hint">
                                    Add <strong>${(100 - subtotal).toFixed(2)}</strong> more to unlock <strong>FREE SHIPPING</strong>!
                                </div>
                            )}

                            <hr className="summary-divider" />

                            <div className="summary-row total-row">
                                <span className="total-label">Total Estimate</span>
                                <span className="total-amount">${totalOrder.toFixed(2)}</span>
                            </div>

                            <button
                                className="checkout-btn"
                                onClick={handleCheckout}
                            >
                                <i className="fa-solid fa-credit-card"></i> Proceed to Checkout
                            </button>

                            <div className="security-badge">
                                <i className="fa-solid fa-shield-halved"></i>
                                <span>SSL Encrypted Checkout Protection</span>
                            </div>
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}

export default Cart;