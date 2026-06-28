import React, {  useEffect, useState } from 'react'

const Count = () => {
const [count , setCount] = useState(0)
const [times, setTimes] = useState(0)
useEffect(()=>{
console.log("hi");
return()=>{
    console.log("ji");
    
}

},[count])


  return (    
    <div>
        <h2>Count : {count}</h2>
        <h2>Times : {times}</h2>
        <button onClick={()=>setCount((value)=> value-1)} >-</button>
        <button onClick={()=>setCount((value)=> value+1)} >+</button>
        <button onClick={()=>setTimes((value)=> value+1)} >T</button>
    </div>
  )
}

export default Count