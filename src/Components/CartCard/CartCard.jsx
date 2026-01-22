import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { RemoveItem } from "../../redux/cartSlice";
import "./CartCard.css";

function CartCard({ id, name, price, image }) {
  const dispatch = useDispatch()

  return (
    <div className="CartCard">
      <img src={image} alt={name} />
      <div>
        <h4>{name}</h4>
        <p>₹{price}</p>
      </div>
      <button onClick={() => dispatch(RemoveItem(id))}>
        <RiDeleteBin6Line />
      </button>
    </div>
  )
}

export default CartCard
