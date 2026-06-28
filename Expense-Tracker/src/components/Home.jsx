
import { createContext, useContext, useState } from "react"
import data from "../data.json"
import Product from "./Product.jsx"
import { cartContext } from "../App.jsx"
const Home = () => {
    const {cart,setCart} = useContext(cartContext)
    const [products] = useState(data)
    // console.log(cart);
    
  return (
    <div className="flex flex-wrap gap-3 m-2   ">

        {
            products.map((product)=>(
                <Product key={product.id} product={product} cart = {cart} setCart={setCart}  />
            ))
        }
    </div>
  )
}

export default Home