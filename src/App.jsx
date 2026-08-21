import "./App.css";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Gaming Laptop",
    price: 79999,
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=900",
    category: "Gaming",
    description: "High-performance laptop for gaming and professional work.",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    category: "Audio",
    description: "Premium sound with advanced noise cancellation.",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 3499,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900",
    category: "Gaming",
    description: "RGB mechanical keyboard built for every setup.",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=900",
    category: "Gaming",
    description: "Ultra-fast gaming mouse with precision tracking.",
  },
  {
    id: 5,
    name: "Smart Watch",
    price: 5999,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900",
    category: "Mobile",
    description: "Smart fitness watch with health and activity tracking.",
  },
  {
    id: 6,
    name: "Gaming Controller",
    price: 3999,
    image:
      "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=900",
    category: "Gaming",
    description: "Wireless controller designed for immersive gaming.",
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 2999,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900",
    category: "Audio",
    description: "Powerful wireless speaker with deep bass and clear sound.",
  },
  {
    id: 8,
    name: "4K Webcam",
    price: 6499,
    image:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=900",
    category: "Accessories",
    description: "Ultra-HD webcam perfect for streaming and video calls.",
  },
  {
    id: 9,
    name: "Smartphone",
    price: 42999,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900",
    category: "Mobile",
    description: "Powerful smartphone with a stunning display.",
  },
  {
    id: 10,
    name: "Tablet Pro",
    price: 32999,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=900",
    category: "Mobile",
    description: "Slim and powerful tablet for work and entertainment.",
  },
  {
    id: 11,
    name: "Gaming Monitor",
    price: 24999,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900",
    category: "Gaming",
    description: "High-refresh-rate monitor with immersive visuals.",
  },
  {
    id: 12,
    name: "USB-C Hub",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=900",
    category: "Accessories",
    description: "Multi-port USB-C hub for modern devices.",
  },
];

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          Tech<span>Shop</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className="cart-btn"
          onClick={() => setCartOpen(true)}
        >
          🛒 Cart ({cart.length})
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-small">FUTURE IS HERE</p>

          <h1>
            Next-Gen
            <span>Technology.</span>
          </h1>

          <p className="hero-text">
            Discover powerful gadgets, premium accessories
            and next-generation technology designed for
            people who demand more.
          </p>

          <a href="#products" className="shop-btn">
            Explore Products →
          </a>
        </div>

        <div className="hero-device">
          <div className="device-circle">⚡</div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature">
          <span>🚚</span>
          <div>
            <h3>Fast Delivery</h3>
            <p>Quick & secure delivery</p>
          </div>
        </div>

        <div className="feature">
          <span>🔒</span>
          <div>
            <h3>Secure Payment</h3>
            <p>100% secure checkout</p>
          </div>
        </div>

        <div className="feature">
          <span>⚡</span>
          <div>
            <h3>Premium Quality</h3>
            <p>Best tech products</p>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products" id="products">
        <div className="section-heading">
          <p>OUR COLLECTION</p>

          <h2>
            Featured <span>Products</span>
          </h2>

          <p>
            Carefully selected technology for your setup.
          </p>
        </div>

        {/* SEARCH + FILTER */}
        <div className="product-tools">
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="category-buttons">
            {[
              "All",
              "Gaming",
              "Audio",
              "Mobile",
              "Accessories",
            ].map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <div
                className="product-card"
                key={product.id}
              >
                {/* REAL PRODUCT IMAGE */}
                <div className="product-image-box">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                </div>

                <div className="product-info">
                  <small className="product-category">
                    {product.category}
                  </small>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="product-bottom">
                    <strong>
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>

                    <button
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-products">
            <span>🔍</span>
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>
        )}
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div>
          <p className="about-label">
            ABOUT TECHSHOP
          </p>

          <h2>
            Technology
            <span> without limits.</span>
          </h2>

          <p>
            TechShop is built for technology lovers.
            We bring together powerful devices and
            modern accessories in one simple experience.
          </p>

          <a href="#contact" className="learn-btn">
            Learn More →
          </a>
        </div>

        <div className="about-box">
          <div>
            <strong>10K+</strong>
            <span>Happy Customers</span>
          </div>

          <div>
            <strong>50+</strong>
            <span>Premium Products</span>
          </div>

          <div>
            <strong>24/7</strong>
            <span>Customer Support</span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <p>GET IN TOUCH</p>

        <h2>
          Ready for the
          <br />
          <span>future?</span>
        </h2>

        <button>Contact Us →</button>
      </section>

      {/* CART */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="cart-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Your Cart</h2>

              <button
                className="close-cart"
                onClick={() => setCartOpen(false)}
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>
                  Add some products to get started.
                </p>
              </div>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div
                    className="cart-item"
                    key={index}
                  >
                    <div className="cart-item-icon">
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                    </div>

                    <div className="cart-item-info">
                      <h4>{item.name}</h4>

                      <p>
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        removeFromCart(index)
                      }
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <div className="cart-total">
                  <span>Total</span>

                  <strong>
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </strong>
                </div>

                <button className="checkout-btn">
                  Proceed to Checkout →
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">
          Tech<span>Shop</span>
        </div>

        <p>
          © 2026 TechShop. All rights reserved.
        </p>

        <div className="socials">
          <span>Instagram</span>
          <span>GitHub</span>
          <span>LinkedIn</span>
        </div>
      </footer>

    </div>
  );
}

export default App;