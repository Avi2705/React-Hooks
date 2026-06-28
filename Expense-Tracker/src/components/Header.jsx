import React from 'react'
import {Link} from "react-router-dom"
import Cart from './Cart'
import {  } from 'lucide-react'
const Header = ({cart}) => {
  return (
<div className='flex justify-between items-center bg-gray-500'>
  <div className='text-white p-2 text-xl'>
    Food cart
  </div>
  <ul className='flex gap-3 text-white,pr-2 '>
    <li>
      <Link  to="/" >Home</Link>
    </li>
    <li>
      <Link  to="/cart" >
      Cart {cart.length}
      </Link>


    
    </li>
  </ul>
</div>
  )
}

export default Header