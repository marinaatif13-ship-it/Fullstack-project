import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EditProduct from "./pages/EditProduct";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";
import UploadProduct from "./pages/UploadProduct";
import SellerDashboard from "./pages/SellerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Orders from "./pages/Orders";
import NotFound from "./pages/NotFound";
import ProductReviews from "./components/ProductReviews";
import Search from "./pages/Search";
import AdminUsers from "./pages/AdminUsers";
function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/Cart" element={<Cart />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/upload" element={<UploadProduct />} />

        <Route path="/seller" element={<SellerDashboard />} />

        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/orders" element={<Orders />} />

        <Route path="*" element={<NotFound />} />
<Route path="/edit-product/:id"
  element={<EditProduct />}/>


<Route
  path="/search/:keyword"
  element={<Search />}/>



  <Route
    path="/admin/users"
    element={<AdminUsers />}
/>

<Route
  path="/edit-product/:id"
  element={<EditProduct />}
/>
</Routes>
      <Footer />

    </BrowserRouter>
  );
}

export default App;