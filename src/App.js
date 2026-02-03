import "./App.css";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail";
import { useState } from "react";
import{ ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import Cart from "./pages/Cart";



function App() {
  const [cartItems, setCartItems]=useState([]);

  return (
    <div className="App">
      <Router>
        <div>
          <ToastContainer theme='dark' position="top-center" />
            <Header cartItems={cartItems}/>

        <Routes>
          {/* Home page */}
          <Route path="/" element={<Home />} />

          {/* Search page */}
          <Route path="/search" element={<Home />} />

          {/* Product Details page */}
          <Route path="/product/:id" element={<ProductDetail cartItems={cartItems} setCartItems={setCartItems}/>} />
          <Route path="/cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems}/>} />
        </Routes>
        </div>
      
  
        <Footer />
      </Router>
    </div>
  );
}

export default App;
