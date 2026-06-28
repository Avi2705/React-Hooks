import React, { useState } from 'react'


const InputBox = ({click,setClick,notes, setNotes,data,setData, editId, setEditId}) => {
 
    const savenote = (data)=>{

if(editId === null){
        const updated = [...notes, {Data: data, id: Date.now(), createdat : new Date()}]
        setNotes(updated)
                console.log(updated);
                
                setClick(false)
                setData("")
}
else{
    const updatedNotes = notes.map((note)=>
note.id === editId ?{
    ...note, Data:data} : note
    )
    setNotes(updatedNotes)
    setData("" )
    setClick(false)
}
               
    }
  return (

    <div  className='min-h-screen w-full bg-gray-300 relative'> 

 <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '>
                <textarea value={data} onChange={(e)=>setData(e.target.value)}
  className='w-80 h-40 p-4 bg-white border border-gray-300 rounded-xl shadow-lg resize-none outline-none focus:ring-2 focus:ring-green-500'
/>

        <div className='flex justify-between'>

               <button  onClick={()=>savenote(data)} className=' bg-green-500 flex justify-center items-center
                text-white px-4 py-2 rounded-lg hover:bg-green-600 transition'>
        Save
    </button>
               <button onClick={(e)=>{setClick(false)}}  className=' bg-green-500 flex justify-center items-center
                text-white px-4 py-2 rounded-lg hover:bg-green-600 transition'>
        Cancel
    </button>
                    </div>
    
            </div> 
        </div>
  )
}

export default InputBox