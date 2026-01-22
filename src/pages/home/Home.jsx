import { useState } from "react"
import { dummydata } from "../../dummydata"
import Product from "../../Components/Product/Product"
import "./Home.css"

function Home() {
  const [products] = useState(dummydata)

  return (
    <div className="home">
      <h1>Trending Products</h1>
      <div className="product-grid">
        {products.slice(0, 8).map(item => (
          <Product key={item.id} {...item} />
        ))}
      </div>
    </div>
  )
}

export default Home
