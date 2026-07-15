import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const renderStars = (rate) => {
        const stars = [];
        const fullStars = Math.floor(rate);
        const hasHalfStar = rate % 1 >= 0.5;

        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars.push(<i key={i} className="fa-solid fa-star star-filled"></i>);
            } else if (i === fullStars + 1 && hasHalfStar) {
                stars.push(<i key={i} className="fa-solid fa-star-half-stroke star-filled"></i>);
            } else {
                stars.push(<i key={i} className="fa-regular fa-star star-empty"></i>);
            }
        }
        return stars;
    };

    const handleAddToCart = () => {
        if (!isAuthenticated || !user?.isVerified) {
            navigate("/login", {
                state: { from: location, action: "buy" }
            });
        } else {
            dispatch(addToCart(product));
        }
    };

    return (
        <article className="product-card">
            <div className="product-badge">{product.category}</div>

            <div className="product-image-container">
                <img
                    className="product-image"
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                />
            </div>

            <div className="product-info">
                <h3 className="product-title" title={product.title}>
                    {product.title}
                </h3>

                {product.rating && (
                    <div className="product-rating" title={`${product.rating.rate} out of 5 stars`}>
                        <div className="stars-wrapper">{renderStars(product.rating.rate)}</div>
                        <span className="rating-count">({product.rating.count})</span>
                    </div>
                )}

                <div className="product-price-row">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                </div>

                <div className="product-buttons">
                    <Link
                        className="btn btn-secondary details-btn"
                        to={`/product/${product.id}`}
                    >
                        <i className="fa-regular fa-eye"></i> Details
                    </Link>

                    <button
                        className="btn btn-primary cart-btn"
                        onClick={handleAddToCart}
                    >
                        <i className="fa-solid fa-cart-plus"></i> Add
                    </button>
                </div>
            </div>
        </article>
    );
}

export default ProductCard;