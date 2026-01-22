import { useState } from "react"
import { Routes, Route } from "react-router-dom"

import Nav from "./components/Nav/Nav"
import Footer from "./components/Footer/Footer"

import Home from "./pages/home/Home"
import Shop from "./pages/shop/Shop"
import Cart from "./pages/cart/Cart"
import Contact from "./pages/contact/Contact"

function App() {
  const [search, setSearch] = useState("")

  return (
    <>
      <Nav search={search} setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop search={search} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
