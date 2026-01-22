import "./Cart.css"
import { useSelector } from "react-redux"
import CartCard from "../../components/CartCard/CartCard"

function Cart() {
  const cart = useSelector(state => state.cart)
  const total = cart.reduce((a, b) => a + b.price, 0)

  return (
    <div className="cart">
      {cart.length === 0 ? (
        <h1>Your Cart is Empty</h1>
      ) : (
        <>
          {cart.map(item => <CartCard key={item.id} {...item} />)}
          <h2>Total: ₹ {total}</h2>
        </>
      )}
    </div>
  )
}

export default Cart
