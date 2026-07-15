import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

import { fetchProducts } from "../features/products/productSlice";

function Home() {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.products);

    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    if (loading) return (
        <div className="home-loading">
            <Loader />
            <div className="loading-grid">
                {[...Array(8)].map((_, index) => (
                    <div key={index} className="skeleton-card">
                        <div className="skeleton-img"></div>
                        <div className="skeleton-title"></div>
                        <div className="skeleton-price"></div>
                        <div className="skeleton-btn"></div>
                    </div>
                ))}
            </div>
        </div>
    );

    if (error) return (
        <div className="error-container">
            <i className="fa-solid fa-triangle-exclamation error-icon"></i>
            <h2>Failed to load products</h2>
            <p className="error-message">{error}</p>
            <button className="btn btn-primary" onClick={() => dispatch(fetchProducts())}>
                <i className="fa-solid fa-rotate-right"></i> Try Again
            </button>
        </div>
    );

    // Dynamic Categories
    const categories = ["all", ...new Set(products.map((p) => p.category))];

    // Filter Logic
    const filteredProducts = products.filter((product) => {
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="home-container">
            {/* Elegant Hero Banner */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <span className="hero-tag">Summer Sale 2026</span>
                    <h1 className="hero-title">Elevate Your Tech &amp; Style</h1>
                    <p className="hero-lead">
                        Get up to 40% off on top-brand electronics, designer jewelry, and latest fashion apparel. Free shipping worldwide.
                    </p>
                    <div className="hero-features">
                        <span className="hero-feature-item"><i className="fa-solid fa-circle-check"></i> Authentic Brands</span>
                        <span className="hero-feature-item"><i className="fa-solid fa-circle-check"></i> 30-Day Returns</span>
                    </div>
                    <a href="#shop-section" className="btn btn-primary hero-btn">
                        Shop Now <i className="fa-solid fa-arrow-down"></i>
                    </a>
                </div>
            </section>

            {/* Shopping Center Segment */}
            <section id="shop-section" className="shop-section">
                <div className="shop-filters-header">
                    <div className="search-bar-wrapper">
                        <i className="fa-solid fa-magnifying-glass search-icon"></i>
                        <input
                            type="text"
                            placeholder="Search products by title or category..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                        {searchQuery && (
                            <button className="search-clear-btn" onClick={() => setSearchQuery("")}>
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        )}
                    </div>

                    <div className="categories-filter-wrapper">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`category-chip ${selectedCategory === category ? "active" : ""}`}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="catalog-header">
                    <h2 className="catalog-title">
                        {selectedCategory === "all" ? "All Products" : `${selectedCategory}`}
                        <span className="results-count">({filteredProducts.length} items found)</span>
                    </h2>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="no-products-found">
                        <i className="fa-regular fa-folder-open empty-icon"></i>
                        <h3>No Products Found</h3>
                        <p>We couldn't find anything matching your search "{searchQuery}". Try clearing filters or revising terms.</p>
                        <button
                            className="btn btn-secondary"
                            onClick={() => {
                                setSelectedCategory("all");
                                setSearchQuery("");
                            }}
                        >
                            Reset All Filters
                        </button>
                    </div>
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Home;