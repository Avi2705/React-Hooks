import Expenseform from "./components/Expenseform"
import React, { createContext, useState } from "react";
// import Expenseform from "./Expenseform";
import Expenselist from "./components/Expenselist";
import Stickynote from "./components/Stickynote";
import Adviceapp from "./components/Adviceapp";
import Bmiapp from "./components/Bmiapp";
import Lovely from "./components/Lovely.jsx"
import Count from "./components/Count.jsx";
import DigitalClock from "./components/DigitalClock.jsx";
import PasswordGene from "./components/PasswordGene.jsx";
import Data from "./Data.js"
import Faq from "./components/Faq.jsx";
import Calender from "./components/Calender.jsx";
// import Context from "./components/Context.jsx";
import Header from "./components/Header.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import { Home } from "lucide-react";
// import { Home } from "lucide-react";
import Home from "./components/Home.jsx"
import Cart from "./components/Cart.jsx"
export const cartContext = createContext();
 
const App = () => {
  const [cart, setCart] = useState([])                  
  const [score , setScore] = useState(89)
  
  // const [expenses, setExpenses] = useState([]);

  // const addExpense = (expense) => {
  //   setExpenses([...expenses, expense]);
  // };
const handleanswer = ()=>{
setScore((sc)=>sc+1)
}
  return (            
    <>
{/* // <cartContext.Provider value={{cart, setCart}}>
//  <Header  cart={cart} setCart={setCart}/>
    
//     <div>
// <Routes>

//   <Route path="/" element={<Home   />} />
//   <Route path="/cart"  element={<Cart />}/>
// </Routes>
//     </div>
    
// </cartContext.Provider> */}

      
{/* <Calender/> / */}

    {/* {
      Data.map((data)=>(
        <Faq key={data.id}data={data} onanswer={handleanswer} score={score}/>
      )) */}
    {/* } */}
    {/* <Faq /> */}
  {/* <PasswordGene/> */}
    {/* <DigitalClock/> */}
    {/* <Count/> */}
    {/* <Lovely/> */}
    {/* <Bmiapp/> */}
    {/* <Adviceapp/> */}
    {/* <Stickynote/> */}
      {/* <Expenseform onSubmit={addExpense} /> */}
      {/* <Expenselist expenses={expenses} /> */}
    </>
  );
};

export default App;