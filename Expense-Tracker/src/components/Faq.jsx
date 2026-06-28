import { useState } from "react";

const Faq = ({ data,onanswer,score}) => {
const [isclick, setIsclick] = useState(false)
    const handleSubmit = (id, option) =>{
      setIsclick(true)
  if(option === data.answer){
    onanswer()
  }
    }
  return (
    <div className="w-96 bg-white rounded-lg shadow-md p-4">
      <p className="font-semibold">{data.question}</p>
{
  !isclick && 

      data.options.map((option, index) => (
        <button  onClick={()=>{handleSubmit(data.id, option)}} className="border-2 p-2 m-2" key={index}>{option}</button>
      ))
}
<p>{score}</p>
    </div>
  );
};

export default Faq;