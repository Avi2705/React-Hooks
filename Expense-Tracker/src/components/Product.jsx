import React, { useContext, useState } from 'react'
import { cartContext } from '../App'
import { useSearchParams } from 'react-router-dom'

const Product = ({product}) => {
   const {cart,setCart} = useContext(cartContext)
    // console.log(cart);
    const removecart = ()=>{
setCart(cart.filter((e)=>
(
  e.id !== product.id
)))
    }
    const addcart=(product)=>{
     setCart([...cart, product])   
    }
  return (
   
   <div className='w-[200px] h-[280px]  border-2 p-1'>
   <div>
    <img className='w-full h-[150px]' src={product.pic} alt={product.name} />
   </div>
    <div className=' p-1 font-semibold'>

        <h3>Products</h3>
<h3>{product.name}</h3>
    <p>Price Rs: {product.amount}</p>
{
  cart.some((item) => item.id === product.id) ? (
    <button onClick={()=>removecart()}  className="bg-red-600 p-1 rounded-lg">
      Remove
    </button>
  ) : (
    <button onClick={()=>addcart(product)} className="bg-amber-700 p-1 rounded-lg">
      Add to Cart
    </button>
  )
}
    
    </div>
    </div>
  )
}

export default Product