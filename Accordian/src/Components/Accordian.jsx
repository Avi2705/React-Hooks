import React, { useState } from 'react'

import datas from "../../src/Data.js"
export const Accordian = () => {

const [item,setItem] = useState(null)
function handlesingleselection(currentid){
setItem(currentid ===  item?null :currentid)
}

  return (
    <div className='max-w-xl mx-auto mt-5 rounded-2xl bg-gray-500 text-white p-3'>
        <div>
            <div className=' text-center uppercase font-semibold ' >Accordian  </div>
            {
                datas && datas.length > 0 ? datas.map(data =>(
                    <div className='flex-col px-4 py-4 outline-none ' key={data.id} onClick={()=>{handlesingleselection(data.id)}}>
                    <div className='bg-white text-black rounded-xl p-2'>
                        <h3>{data.question}</h3>
                        <span className='cursor-pointer'>+</span>
                    
                    
    {item === data.id ? (
      <div className='bg-gray-400 rounded-xl p-2 text-white '>{data.answer}</div>
    ) : null}
    </div>
    </div>
                )) :<div>No data</div>
                
}
        </div>
    </div>
  );
}
