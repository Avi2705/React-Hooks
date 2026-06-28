
import {MoveLeft, MoveLeftIcon, MoveRight} from "lucide-react"
import { useState } from "react";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
const weeks = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
const Calender = () => {
  const [date, setDate] = useState(new Date())
const handleclick =()=>{
    console.log(Math.floor(Math.random()*10000000));
    
} 
const dayInMonth =()=> {
  const dayArray = [];
  const firstday = new Date(date.getFullYear(), date.getMonth(),1)
  const lastday = new Date(date.getFullYear(), date.getMonth()+1,0)
  console.log(firstday);
  console.log(lastday);
  
  return dayArray;
}
dayInMonth()

  return (
    <div className="min-h-screen bg-gray-500 flex justify-center items-center" >
      <div className="w-[620px] rounded-xl bg-white shadow-lg p-6">

        <div className="flex items-center justify-between mb-6">
            <button className='m-6' > <MoveLeft/></button>
  
        <select  className='m-6'  name="" id="" value={date.getMonth()} >
          {
            months.map((month,index)=>(
<option  key={index} value={index}>{month}</option>
            ))
          }
        </select>
      
        <select className='m-6' name="" id="" value={date.getFullYear()}>
          {
            Array.from({length:10},(_,i)=>
              date.getFullYear() - 5 + i
            ).map((year)=>( <option key={year} value={year}>{year}</option>

            ))
          }
        </select>
        <button  className='m-6' > <MoveRight/>         </button>
            </div>
            <div className="flex gap-3">
<div className="grid grid-cols-7 text-center font-semibold  mb-2 ">

              {
                weeks.map((week)=>(
                  <div className="" key={week}>{week}</div>
                ))
              }
              </div>
              </div>
            </div>
    </div>
  )
}

export default Calender 