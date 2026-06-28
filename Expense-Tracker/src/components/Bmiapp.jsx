import React, { use, useState } from 'react'

const Bmiapp = () => {
    const [height, setHeight] = useState("")
    const [weight, setWeight] = useState("")
    const [bmi, setBmi] = useState("")
 
const calculateBMI = () =>{
    const heihtinm = height / 100;
    const bmivalue = weight / (heihtinm * heihtinm)
    setBmi(bmivalue.toFixed(2))
    setHeight("")
    setWeight("")
}

  return (
    <div className='min-h-screen bg-gray-600  relative'>
<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-84 bg-white p-3 rounded-lg'>
<h3 className='text-2xl text-center mb-3 font-semibold'>BMI CALCULATOR</h3>
<div className=''>
    <input value={height} onChange={(e)=>setHeight(e.target.value)} className='mb-2 bg-gray-200 w-full p-1 rounded-xl outline-none border-2' type="text" placeholder='Enter the Height' />
    <input value={weight} onChange={(e)=>setWeight(e.target.value)} className='mb-2 bg-gray-200 w-full p-1 rounded-xl outline-none border-2' type="text" placeholder='Enter the Weight' />

<button onClick={()=>calculateBMI()} className='bg-green-500 p-2 rounded-2xl'>Calculate BMI</button>

</div>

{bmi &&
<div className='flex-col bg-gray-400 rounded-2xl p-3 mt-2'>
    <p >BMI is {bmi}</p>
    <p>Status: {bmi > 30 ? "good" : bmi > 50 ? "average": ""}

    </p>

</div>
}

</div>



    </div>
  )
}

export default Bmiapp