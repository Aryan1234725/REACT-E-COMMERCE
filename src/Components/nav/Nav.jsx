import "./Nav.css"
import { Link } from "react-router-dom"
import { FiShoppingCart } from "react-icons/fi"
import { IoSearchOutline } from "react-icons/io5"
import { useSelector } from "react-redux"

function Nav({ search, setSearch }) {
  const cart = useSelector(state => state.cart)

  return (
    <div className="nav">
      <div className="top-nav">
        <Link to="/" className="logo">V-Shop</Link>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button><IoSearchOutline /></button>
        </div>

        <Link to="/cart" className="cart-box">
          <FiShoppingCart />
          <span>{cart.length}</span>
        </Link>
      </div>

      <ul className="bottom-nav">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/cart">Cart</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </div>
  )
}

export default Nav
