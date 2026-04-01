import React, { createContext, useContext, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
  Navigate,
  useNavigate,
} from "react-router-dom";

// ================= CONTEXT =================
const AppContext = createContext();

const AppProvider = ({ children }) => {
  const fakeProducts = [
    {
      id: 1,
      title: "Red Sneakers",
      description: "Stylish red sneakers for everyday wear.",
      price: 59.99,
      image: "https://source.unsplash.com/400x400/?sneakers,red",
    },
    {
      id: 2,
      title: "Blue Hoodie",
      description: "Comfortable blue hoodie made from organic cotton.",
      price: 39.99,
      image: "https://source.unsplash.com/400x400/?hoodie,blue",
    },
    {
      id: 3,
      title: "Smart Watch",
      description: "Track your fitness and notifications on the go.",
      price: 199.99,
      image: "https://source.unsplash.com/400x400/?smartwatch",
    },
    {
      id: 4,
      title: "Sunglasses",
      description: "Trendy sunglasses to protect your eyes.",
      price: 24.99,
      image: "https://source.unsplash.com/400x400/?sunglasses",
    },
  ];

  const [products] = useState(fakeProducts);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (product) => setCart((prev) => [...prev, product]);

  return (
    <AppContext.Provider value={{ products, cart, addToCart, user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};

const useApp = () => useContext(AppContext);

// ================= NAVBAR =================
const Navbar = () => {
  const { cart, user } = useApp();
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "15px", background: "#222", color: "#fff" }}>
      <Link style={{ color: "#fff", textDecoration: "none" }} to="/">Home</Link>
      <Link style={{ color: "#fff", textDecoration: "none" }} to="/products">Products</Link>
      <Link style={{ color: "#fff", textDecoration: "none" }} to="/cart">Cart ({cart.length})</Link>
      {user ? <Link style={{ color: "#fff", textDecoration: "none" }} to="/checkout">Checkout</Link> : <Link style={{ color: "#fff", textDecoration: "none" }} to="/login">Login</Link>}
    </nav>
  );
};

// ================= HOME =================
const Home = () => (
  <div style={{ textAlign: "center", padding: "50px" }}>
    <h1>Welcome to the Fake Store 🛍️</h1>
    <p>Browse products and add to your cart!</p>
  </div>
);

// ================= PRODUCTS =================
const Products = () => {
  const { products } = useApp();
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        style={{ marginBottom: "20px", padding: "10px", width: "100%", maxWidth: "400px" }}
      />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filtered.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              width: "200px",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            className="product-card"
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <Link to={`/products/${product.id}`} style={{ textDecoration: "none", color: "#007bff" }}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

// ================= PRODUCT DETAILS =================
const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart } = useApp();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.title}</h2>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "300px", borderRadius: "10px" }}
      />
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        style={{
          padding: "10px 20px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>

      <div style={{ marginTop: "20px" }}>
        <Link to="overview">Overview</Link> |{" "}
        <Link to="reviews">Reviews</Link> |{" "}
        <Link to="specs">Specifications</Link>
      </div>

      <Routes>
        <Route path="overview" element={<p>This is the overview section</p>} />
        <Route path="reviews" element={<p>No reviews yet</p>} />
        <Route path="specs" element={<p>Specs info here</p>} />
      </Routes>
    </div>
  );
};

// ================= CART =================
const Cart = () => {
  const { cart } = useApp();
  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items yet</p>
      ) : (
        cart.map((item, i) => (
          <div key={i} style={{ marginBottom: "10px", borderBottom: "1px solid #ddd", paddingBottom: "5px" }}>
            {item.title} - ${item.price}
          </div>
        ))
      )}
    </div>
  );
};

// ================= LOGIN =================
const Login = () => {
  const { setUser } = useApp();
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return alert("Please enter your name");
    setUser({ name });
    navigate("/checkout");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>Login</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        style={{ padding: "10px", marginRight: "10px" }}
      />
      <button type="submit" style={{ padding: "10px 20px", background: "#28a745", color: "#fff", border: "none", borderRadius: "5px" }}>
        Login
      </button>
    </form>
  );
};

// ================= CHECKOUT =================
const Checkout = () => (
  <div style={{ padding: "20px" }}>
    <h2>Checkout Page (Protected)</h2>
    <p>Thanks for shopping with us!</p>
  </div>
);

// ================= PROTECTED ROUTE =================
const ProtectedRoute = ({ children }) => {
  const { user } = useApp();
  return user ? children : <Navigate to="/login" />;
};

// ================= APP =================
export default function App() {
  return (
    <AppProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id/*" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AppProvider>
  );
}