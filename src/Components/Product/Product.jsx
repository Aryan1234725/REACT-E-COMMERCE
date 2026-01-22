import "./Product.css"
import { useDispatch } from "react-redux"
import { AddItem } from "../../redux/cartSlice"

function Product({ id, name, price, image }) {
  const dispatch = useDispatch()

  return (
    <div className="product">
      <img src={image} />
      <h3>{name}</h3>
      <p>₹ {price}</p>
      <button onClick={() => dispatch(AddItem({ id, name, price, image }))}>
        Add to Cart
      </button>
    </div>
  )
}

export default Product
