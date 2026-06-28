import React, { useState } from 'react'
import InputBox from './InputBox.jsx'
import DisplayNotes from './DisplayNotes.jsx'
const Stickynote = () => {
    const [click , setClick] = useState(false)
       const [datas , setDatas] = useState("")
    const [notes, setNotes] = useState([])
    const [editId, setEditId] = useState(null);
const editfunc  = (data) =>{
    setEditId(data.id);
setDatas(data.Data);
setClick(true);
}

    return (
        
        <div className="min-h-screen bg-gray-900 p-8">

  {/* Rope */}

  {/* Notes */}
  {notes.length > 0 && (
//   {/* <div className="w-full h-2 bg-amber-900 rounded-full mb-12 shadow-md"></div> */}
    <div className="flex flex-wrap justify-center gap-8">
      {notes.map((data) => (
        <div
          key={data.id}
          className="
            relative
            w-64
            min-h-44
            bg-yellow-200
            p-5
            rounded-sm
            shadow-xl
            rotate-1
            hover:rotate-0
            hover:scale-105
            transition-all
            duration-300
          "
        >
          {/* Pin */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-2xl">
            📌
          </div>

          {/* Note Content */}
          <p className="mt-4 text-gray-800 font-medium ">
            {data.Data}
          </p>

          {/* Date */}
          <small className="absolute bottom-3 left-4 text-gray-600 text-xs">
            {data.createdat.toLocaleDateString()}
          </small>
          <button onClick={()=>editfunc(data)} className='bg-red-600 rounded-xl p-1'>edit</button>
        </div>
      ))}
    </div>
  )}

  {/* Create Button */}
  {!click && (

    <button
      onClick={() => setClick(true)}
      className="
        fixed
        bottom-8
        right-8
        bg-green-500
        hover:bg-green-600
        text-white
        px-6
        py-3
        rounded-full
        shadow-xl
        font-semibold
        transition
        hover:scale-110
      "
    >
      + Create Note
    </button>
  )}

  {/* Input Box */}
  {click && (
    <InputBox
      click={click}
      setClick={setClick}
      notes={notes}
      setNotes={setNotes}
      data={datas}
      setData={setDatas}
      editId={editId}
setEditId={setEditId}
    />
  )}
</div>
    )
}

export default Stickynote