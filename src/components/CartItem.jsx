import { useDispatch } from "react-redux";
import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
} from "../features/cart/cartSlice";

function CartItem({ item }) {
    const dispatch = useDispatch();

    return (
        <div className="cart-item">
            <div className="cart-item-image-container">
                <img
                    className="cart-item-image"
                    src={item.image}
                    alt={item.title}
                />
            </div>

            <div className="cart-item-details">
                <div className="cart-item-meta">
                    <span className="cart-item-category">{item.category}</span>
                    <h3 className="cart-item-title">{item.title}</h3>
                    <span className="cart-item-unit-price">${item.price.toFixed(2)} each</span>
                </div>

                <div className="cart-item-actions">
                    <div className="quantity-controller">
                        <button
                            className="qty-btn"
                            onClick={() => dispatch(decreaseQuantity(item.id))}
                            aria-label="Decrease quantity"
                        >
                            <i className="fa-solid fa-minus"></i>
                        </button>

                        <span className="qty-number">{item.quantity}</span>

                        <button
                            className="qty-btn"
                            onClick={() => dispatch(increaseQuantity(item.id))}
                            aria-label="Increase quantity"
                        >
                            <i className="fa-solid fa-plus"></i>
                        </button>
                    </div>

                    <div className="cart-item-price-info">
                        <span className="subtotal-label">Subtotal</span>
                        <span className="subtotal-amount">
                            ${(item.price * item.quantity).toFixed(2)}
                        </span>
                    </div>

                    <button
                        className="remove-btn"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        aria-label="Remove item"
                    >
                        <i className="fa-regular fa-trash-can"></i>
                        <span className="remove-text">Remove</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CartItem;