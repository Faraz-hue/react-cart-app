import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const { products } = useSelector((state) => state.products);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const product = products.find((item) => item.id === Number(id));

    if (!product) {
        return (
            <div className="product-not-found">
                <i className="fa-solid fa-circle-exclamation error-icon"></i>
                <h2>Product Not Found</h2>
                <p>The product you are looking for does not exist or has been removed.</p>
                <Link to="/" className="btn btn-primary">
                    <i className="fa-solid fa-house"></i> Return Home
                </Link>
            </div>
        );
    }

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
            alert(`${product.title} added to cart!`);
        }
    };

    return (
        <div className="details-page-container">
            <Link to="/" className="back-link">
                <i className="fa-solid fa-arrow-left"></i> Back to Products
            </Link>

            <div className="product-details-layout">
                <div className="details-image-section">
                    <div className="details-image-wrapper">
                        <img
                            className="details-image"
                            src={product.image}
                            alt={product.title}
                        />
                    </div>
                </div>

                <div className="details-info-section">
                    <span className="details-category-badge">{product.category}</span>
                    <h1 className="details-title">{product.title}</h1>

                    {product.rating && (
                        <div className="details-rating-row">
                            <div className="stars-wrapper">{renderStars(product.rating.rate)}</div>
                            <span className="rating-text">
                                <strong>{product.rating.rate}</strong> / 5.0 ({product.rating.count} reviews)
                            </span>
                        </div>
                    )}

                    <div className="details-price-tag">
                        ${product.price.toFixed(2)}
                    </div>

                    <div className="details-description-box">
                        <h3>Description</h3>
                        <p>{product.description}</p>
                    </div>

                    <div className="details-benefits">
                        <div className="benefit-item">
                            <i className="fa-solid fa-truck-fast"></i>
                            <span>Free standard shipping</span>
                        </div>
                        <div className="benefit-item">
                            <i className="fa-solid fa-rotate-left"></i>
                            <span>30-Day Hassle-Free Returns</span>
                        </div>
                    </div>

                    <button
                        className="btn btn-primary details-cart-btn"
                        onClick={handleAddToCart}
                    >
                        <i className="fa-solid fa-cart-plus"></i> Add to Shopping Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;