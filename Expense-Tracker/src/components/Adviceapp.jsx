import React, { useState } from 'react'

const Adviceapp = () => {
    const [advice, setAdvice] = useState("")
const getAdive = async()=>{
    const query ="love"
    const response = await fetch(`	https://api.adviceslip.com/advice/search/${query}`)
    const data = await response.json()
    console.log(data);
    
    if (data.slips && data.slips.length > 0) {
  setAdvice(data.slips[4].advice, data.slips[4].date);
} else {
  setAdvice('no advice found');
}
}

  return (
    <div className='bg-gray-600 min-h-screen flex justify-center items-center'>
    {advice &&     <div>
            <p>{advice}</p>
        </div>
}
        <button onClick={()=>getAdive()} className='bg-white  p-2 rounded-xl font-semibold hover:scale-105 '>Give Advice</button>
    </div>
  )
}

export default Adviceapp