import React, { useActionState, useEffect, useState } from 'react'

const DigitalClock = () => {
  const [currTime, setCurrTime] = useState(new Date())
  useEffect(()=>{
const timer = setInterval(() => {
  setCurrTime(new Date())
console.log("hi");

}, 1000);

return()=>clearInterval(timer)
  },[])

const formatHour = (hr)=>{
  return hr === 0 ? 12 : hr > 12 ? hr -12 : hr;
}
const formatmin = (min)=>{

}

const formatTime = (num)=>{
  return num < 10 ? `0${num}`: num;
}

  return (
    <div className='bg-gray-600 min-h-screen flex items-center justify-center'>
      <div className='bg-white w-64 text-center'>
        <h3>Digital Clock </h3>
        <div className='flex justify-center gap-3'>
         <p>{formatTime(formatHour(currTime.getHours()))}</p>
        <p>{formatTime(currTime.getMinutes())}</p>
        <p>{formatTime(currTime.getSeconds())}</p>
        {/* <p>{formatTime(currTime.getMilliseconds())}</p> */}
        </div>
      </div>
    </div>
  )
} 

export default DigitalClock