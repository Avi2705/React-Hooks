import React, { useEffect, useState } from 'react'
import Product from './Product'

const Cart = ({cart, setCart}) => {
  const [total , setTotal] = useState(0)
 
 useEffect(()=>{
  setTotal(cart.reduce((acc, curr)=>(acc + parseInt(curr.amount))))
 }, [cart])
  return (
    cart.map((product)=>(

      <div className='w-[200px] h-[300px]  border-2 p-1'>
   <div>
    <img className='w-full h-[150px]' src={product.pic} alt="ki" />
   </div>
    <div className=' p-1 font-semibold'>

        <h3>Products</h3>
<h3>{product.name}<em></em></h3>
    <p>Price Rs:{product.amount}</p>
   {/* <button className='border-2 p-1 bg-gray-400 rounded-lg' >Remove</button> */}
    <h3>Total Amount:{total}</h3>
    </div>
    </div>
))

    )
}

export default Cart