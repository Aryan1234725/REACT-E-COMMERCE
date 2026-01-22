import { useEffect, useState } from "react"
import "./Shop.css"
import { dummydata } from "../../dummydata"
import Product from "../../Components/Product/Product"

function Shop({ search }) {
  const [data, setData] = useState(dummydata)

  useEffect(() => {
    if (search === "") {
      setData(dummydata)
    } else {
      setData(
        dummydata.filter(item =>
          item.name.toLowerCase().includes(search.toLowerCase())
        )
      )
    }
  }, [search])

  return (
    <div className="shop">
      <h1>Shop</h1>

      <div className="product-grid">
        {data.length > 0
          ? data.map(item => <Product key={item.id} {...item} />)
          : <p className="no-result">No Products Found</p>
        }
      </div>
    </div>
  )
}

export default Shop
