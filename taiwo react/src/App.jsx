import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import './App.css';
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";
function App() {
  const [cart, setCart]= useState([]);
  function addToCart(food) {
    setCart([...cart, food]);
  }
  function removeFromCart(index) {
    setCart(cart.filter((item, i)=> i !== index));
  }
  return (
   <BrowserRouter>
   <Navbar />
   <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/menu" element={<Menu
    cart={cart}
    addToCart={addToCart}
    removeFromCart={removeFromCart}
    />
    }
     />
    <Route path="/contact" element={<Contact/>} />
   </Routes>
   </BrowserRouter>
  );

}
export default App;
