import React, { useEffect, useState } from "react";

const productSections = [
  {
    title: "Electronics Collection",
    category: "Electronics",
    products: [
      { id: 1, name: "Wireless Headphones", price: 1499, oldPrice: 2499, design: "Wireless Design", stock: true, rating: 4.5, reviews: 210, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600" },
      { id: 2, name: "Gaming Headphones", price: 2299, oldPrice: 3499, design: "Gaming RGB", stock: true, rating: 4.6, reviews: 140, image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600" },
      { id: 3, name: "Bluetooth Earbuds", price: 999, oldPrice: 1799, design: "Compact Design", stock: true, rating: 4.2, reviews: 99, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600" },
    ],
  },
  {
    title: "Men Fashion",
    category: "Men Fashion",
    products: [
      { id: 4, name: "Casual Shirt", price: 899, oldPrice: 1499, design: "Formal Casual", stock: true, rating: 4.3, reviews: 85, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600" },
      { id: 5, name: "Denim Jacket", price: 1799, oldPrice: 2799, design: "Streetwear", stock: true, rating: 4.5, reviews: 130, image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600" },
      { id: 6, name: "Oversized T-Shirt", price: 599, oldPrice: 999, design: "Oversized Fit", stock: true, rating: 4.1, reviews: 55, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
    ],
  },
  {
    title: "Women Fashion",
    category: "Women Fashion",
    products: [
      { id: 7, name: "Women Jacket", price: 1899, oldPrice: 2999, design: "Modern Look", stock: true, rating: 4.4, reviews: 120, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600" },
      { id: 8, name: "Stylish Handbag", price: 1299, oldPrice: 2199, design: "Premium Bag", stock: true, rating: 4.6, reviews: 150, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
      { id: 9, name: "Fashion Sunglasses", price: 799, oldPrice: 1299, design: "Trendy Design", stock: true, rating: 4.2, reviews: 75, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600" },
    ],
  },
  {
    title: "Kitchen Products",
    category: "Kitchen Products",
    products: [
      { id: 10, name: "Non Stick Pan", price: 999, oldPrice: 1599, design: "Premium Cookware", stock: true, rating: 4.5, reviews: 180, image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600" },
      { id: 11, name: "Kitchen Knife Set", price: 1199, oldPrice: 1999, design: "Sharp Steel", stock: true, rating: 4.3, reviews: 95, image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600" },
      { id: 12, name: "Coffee Maker", price: 2499, oldPrice: 3999, design: "Modern Kitchen", stock: true, rating: 4.7, reviews: 210, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600" },
    ],
  },
  {
    title: "Books Collection",
    category: "Books",
    products: [
      { id: 13, name: "Programming Book", price: 499, oldPrice: 899, design: "Coding Guide", stock: true, rating: 4.6, reviews: 220, image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600" },
      { id: 14, name: "Business Book", price: 399, oldPrice: 799, design: "Self Growth", stock: true, rating: 4.4, reviews: 130, image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600" },
      { id: 15, name: "Study Notebook", price: 199, oldPrice: 399, design: "Student Essential", stock: true, rating: 4.2, reviews: 80, image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600" },
    ],
  },
  {
    title: "Shoes Collection",
    category: "Shoes",
    products: [
      { id: 16, name: "Nike Air Max", price: 2499, oldPrice: 3499, design: "Sport Design", stock: true, rating: 4.5, reviews: 120, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
      { id: 17, name: "White Sneakers", price: 1999, oldPrice: 2999, design: "Casual Design", stock: true, rating: 4.3, reviews: 90, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600" },
      { id: 18, name: "Running Shoes", price: 2799, oldPrice: 3999, design: "Running Design", stock: true, rating: 4.6, reviews: 150, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600" },
      { id: 19, name: "Leather Boots", price: 3499, oldPrice: 4999, design: "Leather Design", stock: true, rating: 4.7, reviews: 200, image: "https://www.albertotorresi.com/cdn/shop/files/DSC_6837.jpg?v=1757404552" },
    ],
  },
];

const mainCategories = [
  { name: "Electronics", icon: "🎧", color: "from-blue-600 to-cyan-500" },
  { name: "Men Fashion", icon: "👕", color: "from-slate-800 to-blue-700" },
  { name: "Women Fashion", icon: "👗", color: "from-pink-500 to-rose-500" },
  { name: "Kitchen Products", icon: "🍳", color: "from-orange-500 to-yellow-500" },
  { name: "Books", icon: "📚", color: "from-violet-600 to-purple-500" },
  { name: "Shoes", icon: "👟", color: "from-green-600 to-emerald-500" },
];

export default function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("wishlist")) || []);
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem("orders")) || []);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || null);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [pendingProduct, setPendingProduct] = useState(null);
  const [showOrders, setShowOrders] = useState(false);
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem("orders", JSON.stringify(orders)), [orders]);
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 1800);
  };

  const selectedSection = productSections.find((s) => s.category === selectedCategory);

  const addProductToCart = (product) => {
    const item = cart.find((p) => p.id === product.id);

    if (item) {
      setCart(cart.map((p) => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    showToast("Added to cart successfully");
  };

  const handleAddToCart = (product) => {
    if (!user) {
      setPendingProduct(product);
      setShowAuth(true);
      return;
    }
    addProductToCart(product);
  };

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
      showToast("Removed from wishlist");
    } else {
      setWishlist([...wishlist, id]);
      showToast("Added to wishlist");
    }
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password || (authMode === "signup" && !form.name)) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      name: form.name || form.email.split("@")[0],
      email: form.email,
    };

    setUser(newUser);
    setShowAuth(false);
    setForm({ name: "", email: "", password: "" });
    showToast(authMode === "login" ? "Login successful" : "Signup successful");

    if (pendingProduct) {
      addProductToCart(pendingProduct);
      setPendingProduct(null);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    showToast("Logout successful");
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal > 2000 || subtotal === 0 ? 0 : 99;
  const discount = subtotal > 5000 ? 500 : 0;
  const finalTotal = subtotal + delivery - discount;

  const checkout = () => {
    if (!user) {
      setShowAuth(true);
      return;
    }

    if (cart.length === 0) {
      alert("Cart empty hai!");
      return;
    }

    const newOrder = {
      id: Date.now(),
      items: cart,
      total: finalTotal,
      date: new Date().toLocaleDateString(),
    };

    setOrders([newOrder, ...orders]);
    setCart([]);
    showToast("Order placed successfully");
  };

  return (
    <div className="min-h-screen w-full bg-green-to-br from-slate-100 via-blue-50 to-green-100">
      {toast && (
        <div className="fixed right-5 top-5 z-[100] rounded-2xl bg-slate-950 px-6 py-3 font-bold text-white shadow-2xl">
          {toast}
        </div>
      )}

      <header className="rounded-b-[45px] bg-gradient-to-br from-indigo-950 via-blue-800 to-fuchsia-700 px-6 py-6 text-white md:px-16 md:pb-20">
        <nav className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-widest">SRKART</h2>

          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => setShowOrders(true)} className="rounded-full bg-white/15 px-4 py-2 font-bold text-white backdrop-blur hover:bg-white/25">
              Orders
            </button>

            <button className="rounded-full bg-white/15 px-4 py-2 font-bold text-white backdrop-blur">
              Wishlist {wishlist.length}
            </button>

            <button className="rounded-full bg-white/15 px-4 py-2 font-bold text-white backdrop-blur">
              Cart {cart.length}
            </button>

            {user ? (
              <>
                <span className="hidden text-sm text-blue-100 sm:block ">Hi, {user.name}</span>
                <button onClick={logout} className="rounded-full bg-white px-5 py-2 font-bold text-blue-800 hover:bg-blue-100 border border-white">
                  Logout
                </button>
              </>
            ) : (
              <button onClick={() => setShowAuth(true)} className="rounded-full bg-white px-5 py-2 font-bold text-blue-800 hover:bg-blue-100">
                Login
              </button>
            )}
          </div>
        </nav>

        <div className="mt-14 grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="mb-3 font-bold text-yellow-300">Big Saving Days</p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Choose Category, Explore Products
            </h1>
            <p className="mt-4 text-lg text-blue-100">
              Electronics, Fashion, Kitchen, Books and more with premium offers.
            </p>

            <button onClick={() => window.scrollTo({ top: 430, behavior: "smooth" })} className="mt-6 rounded-full bg-white px-8 py-4 font-extrabold text-blue-800 transition hover:scale-105">
              Start Shopping
            </button>
          </div>

          <div className="hidden rounded-[35px] bg-white/10 p-6 backdrop-blur md:block">
            <div className="rounded-[30px] bg-white p-4 text-slate-900 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800" className="h-72 w-full rounded-[25px] object-cover" />
              <h3 className="mt-4 text-2xl font-extrabold">Mega Shopping Festival</h3>
              <p className="text-slate-500">Up to 60% off on selected items</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex flex-col gap-7 p-5 md:flex-row md:p-12">
        <section className="flex-1">
          {!selectedCategory ? (
            <>
              <div className="mb-8 text-center">
                <h2 className="text-4xl font-extrabold text-slate-900">
                  Select Shopping Category
                </h2>
                <p className="mt-2 text-slate-500">
                  Pehle category choose karo, phir uske products dekho.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {mainCategories.map((cat) => (
                  <div
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`cursor-pointer rounded-[35px] bg-gradient-to-br ${cat.color} p-8 text-white shadow-2xl transition duration-300 hover:-translate-y-2 hover:scale-[1.03]`}
                  >
                    <div className="text-6xl">{cat.icon}</div>
                    <h3 className="mt-6 text-3xl font-extrabold">{cat.name}</h3>
                    <p className="mt-3 text-white/80">
                      Click to explore products, designs and latest offers.
                    </p>
                    <button className="mt-6 rounded-full bg-white px-6 py-3 font-bold text-slate-900">
                      Explore Now
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-4xl font-extrabold text-slate-900">
                    {selectedCategory}
                  </h2>
                  <p className="text-slate-500">
                    Multiple designs and types available
                  </p>
                </div>

                <button
                  onClick={() => setSelectedCategory(null)}
                  className="rounded-full bg-slate-900 px-6 py-3 font-bold text-white"
                >
                  ← Back to Categories
                </button>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {selectedSection?.products.map((product) => (
                  <div key={product.id} className="group relative overflow-hidden rounded-[28px] bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={() => setSelectedProduct({ ...product, category: selectedCategory })}
                      className="h-56 w-full cursor-pointer object-cover transition duration-300 group-hover:scale-105"
                    />

                    <button onClick={() => toggleWishlist(product.id)} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-lg">
                      {wishlist.includes(product.id) ? "❤️" : "🤍"}
                    </button>

                    <div className="p-5">
                      <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-bold text-violet-700">
                        {product.design}
                      </span>

                      <h3 onClick={() => setSelectedProduct({ ...product, category: selectedCategory })} className="mt-4 cursor-pointer text-xl font-bold text-slate-900 hover:text-blue-600">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        ⭐ {product.rating} ({product.reviews} reviews)
                      </p>

                      <div className="my-3 flex items-end gap-3">
                        <h2 className="text-2xl font-extrabold text-blue-600">₹{product.price}</h2>
                        <p className="text-sm text-slate-400 line-through">₹{product.oldPrice}</p>
                      </div>

                      <p className="mb-4 font-bold text-green-600">
                        {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
                      </p>

                      <button onClick={() => handleAddToCart({ ...product, category: selectedCategory })} className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 py-3 font-bold text-white transition hover:scale-[1.02]">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        <aside className="hidden w-[180px] space-y-4 lg:block">
          {["🔥 60% OFF", "🚚 Free Delivery", "⚡ Flash Sale", "🎁 New Offers", "⭐ Top Deals"].map((ad, index) => (
            <div key={index} className="animate-bounce rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-500 p-5 text-center font-extrabold text-white shadow-xl">
              {ad}
            </div>
          ))}
        </aside>

        <aside className="w-full rounded-[28px] bg-white p-6 shadow-2xl md:sticky md:top-6 md:w-[370px] md:self-start">
          <h2 className="mb-4 text-2xl font-extrabold text-slate-900">Shopping Cart</h2>

          {cart.length === 0 ? (
            <p className="rounded-2xl bg-slate-100 p-4 text-slate-500">No items in cart</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="mb-3 rounded-2xl bg-slate-50 p-4">
                <div className="flex gap-3">
                  <img src={item.image} className="h-16 w-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900">{item.name}</h4>
                    <p className="font-bold text-blue-600">₹{item.price}</p>
                    <p className="text-sm text-slate-500">Item Total: ₹{item.price * item.quantity}</p>
                  </div>
                </div>

                <div className="my-3 flex items-center gap-3">
                  <button onClick={() => setCart(cart.map((p) => p.id === item.id && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p))} className="h-8 w-8 rounded-lg bg-slate-900 text-white">-</button>
                  <span className="font-bold">{item.quantity}</span>
                  <button onClick={() => setCart(cart.map((p) => p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p))} className="h-8 w-8 rounded-lg bg-slate-900 text-white">+</button>
                  <button onClick={() => setCart(cart.filter((p) => p.id !== item.id))} className="ml-auto rounded-xl bg-red-500 px-4 py-2 text-sm font-bold text-white">Remove</button>
                </div>
              </div>
            ))
          )}

          <div className="mt-5 space-y-2 rounded-2xl bg-slate-100 p-4">
            <div className="flex justify-between"><span>Subtotal</span><b>₹{subtotal}</b></div>
            <div className="flex justify-between"><span>Delivery</span><b>{delivery === 0 ? "Free" : `₹${delivery}`}</b></div>
            <div className="flex justify-between text-green-600"><span>Discount</span><b>-₹{discount}</b></div>
            <hr />
            <div className="flex justify-between text-xl"><span className="font-extrabold">Total</span><b>₹{finalTotal}</b></div>
          </div>

          <button onClick={checkout} className="mt-5 w-full rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 py-4 font-extrabold text-white transition hover:scale-[1.02]">
            Checkout
          </button>
        </aside>
      </main>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-5">
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[30px] bg-white p-6 shadow-2xl">
            <button onClick={() => setSelectedProduct(null)} className="absolute right-5 top-5 h-10 w-10 rounded-full bg-slate-100 text-xl font-bold">X</button>

            <div className="grid gap-6 md:grid-cols-2">
              <img src={selectedProduct.image} className="h-80 w-full rounded-[25px] object-cover" />

              <div>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-700">
                  {selectedProduct.category}
                </span>

                <h2 className="mt-4 text-3xl font-extrabold text-slate-900">{selectedProduct.name}</h2>
                <p className="mt-2 text-slate-500">Premium quality product with stylish {selectedProduct.design} and best value.</p>
                <p className="mt-3">⭐ {selectedProduct.rating} ({selectedProduct.reviews} reviews)</p>

                <div className="my-4 flex items-end gap-3">
                  <h2 className="text-3xl font-extrabold text-blue-600">₹{selectedProduct.price}</h2>
                  <p className="text-slate-400 line-through">₹{selectedProduct.oldPrice}</p>
                </div>

                <ul className="mb-5 space-y-2 text-slate-600">
                  <li>✅ Fast delivery available</li>
                  <li>✅ 7 days easy return</li>
                  <li>✅ Secure payment</li>
                  <li>✅ Quality checked product</li>
                </ul>

                <button onClick={() => handleAddToCart(selectedProduct)} className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 py-4 font-extrabold text-white">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAuth && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-5">
          <div className="relative w-full max-w-md rounded-[30px] bg-white p-8 shadow-2xl">
            <button onClick={() => setShowAuth(false)} className="absolute right-5 top-5 h-9 w-9 rounded-full bg-slate-100 text-xl font-bold">X</button>

            <h2 className="text-3xl font-extrabold text-slate-900">
              {authMode === "login" ? "Login Required" : "Create Account"}
            </h2>

            <form onSubmit={handleAuthSubmit} className="mt-6 flex flex-col gap-4">
              {authMode === "signup" && (
                <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-2xl border border-slate-300 px-5 py-4 outline-none focus:border-blue-500" />
              )}

              <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-2xl border border-slate-300 px-5 py-4 outline-none focus:border-blue-500" />
              <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="rounded-2xl border border-slate-300 px-5 py-4 outline-none focus:border-blue-500" />

              <button className="rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 py-4 font-extrabold text-white">
                {authMode === "login" ? "Login" : "Sign Up"}
              </button>
            </form>

            <h4 className="mt-5 text-center text-slate-500">
              {authMode === "login" ? "New user?" : "Already have account?"}
              <span onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")} className="cursor-pointer font-bold text-blue-600">
                {authMode === "login" ? " Sign Up" : " Login"}
              </span>
            </h4>
          </div>
        </div>
      )}

      {showOrders && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-5">
          <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[30px] bg-white p-8 shadow-2xl">
            <button onClick={() => setShowOrders(false)} className="absolute right-5 top-5 h-9 w-9 rounded-full bg-slate-100 text-xl font-bold">X</button>

            <h2 className="mb-5 text-3xl font-extrabold">Order History</h2>

            {orders.length === 0 ? (
              <p className="rounded-2xl bg-slate-100 p-4 text-slate-500">No orders yet</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="mb-4 rounded-2xl bg-slate-100 p-4">
                  <div className="flex justify-between">
                    <b>Order #{order.id}</b>
                    <span>{order.date}</span>
                  </div>

                  <p className="mt-2 font-bold text-blue-600">Total: ₹{order.total}</p>
                  <p className="text-sm text-slate-500">
                    Items: {order.items.map((item) => item.name).join(", ")}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
} 