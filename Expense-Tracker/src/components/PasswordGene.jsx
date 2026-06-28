import React, { useState } from 'react'

const PasswordGene = () => {
    const [length, setLength] = useState()
const [uppercase,setUppercase] = useState(true)
const [lowercase,setLowercase] = useState(true)
const [number,setNumber] = useState(true)
const [symbol,setSymbol] = useState(true)
const [password, setpassword] = useState("")
 

const hanldeclick=()=>{
const pass = Math.floor(Math.random()*1000)
 setpassword(pass)}
return (
    <div className='min-h-screen  bg-gray-500 flex items-center justify-center'>
<div className='w-64 bg-white p-2 '>
    <h2>PASSWORD GENERATOR </h2>
    <div> 
        <input value={length} onChange={(e)=>setLength(parseInt(e.target.value))} className='outline-none border-2 p-1 w-full rounded-lg' placeholder='Enter Password Length' type="Number" />
    </div>
    <div className='m-2'>
        <div> <input checked={uppercase} type="checkbox" /> include uppercase </div>
        <div> <input checked={lowercase} type="checkbox" /> include lowercase </div>
        <div> <input checked={number} type="checkbox" /> include number</div>
        <div> <input checked={symbol} type="checkbox" /> include symbol </div>
    </div>
    <button onClick={()=>hanldeclick()}  className='mb-2 border-2 rounded-lg p-2'>generatePassword</button>
    <p className='border-2 h-6 rounded-2xl' >{password}</p>
</div>
    </div>
  )
}

export default PasswordGene