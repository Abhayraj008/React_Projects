import React, { useState } from "react";
import reactdom from "react-dom/client";
import Header from "./src/nav";
import arr from "./src/arr";
import Card from "./src/section";

function Greet(){
  const [A,Setdata] = useState(arr);
  function High(){
    const b = [...A].sort((a,b)=> b.price - a.price);
      Setdata(b);
  }
   function Low(){
    const b = [...A].sort((a,b)=> a.price - b.price);
    Setdata(b);
  }
  function Men(){
      const data = [...A].filter(item=>
            item.category.toLowerCase().includes("men")
      )
    Setdata(data);
  }
   function Women(){
      const data = [...A].filter(item=>
            item.category.toLowerCase().includes("women")
      )
    Setdata(data);
  }
  function Show(){
    Setdata(A);
  }

  return(
  <>
   <Header/>
   <div className="btn">
  <button onClick={High}>High to Low</button>
  <button onClick={Low}>Low to High</button>
  <button onClick={Men}>Men</button>
  <button onClick={Women}>Women</button>
  <button onClick={Show}>Show All</button>
  </div>
   <div className="container">
   {A.map((item,index)=>(
    <Card
       key = {index}
       name = {item.name}
       image = {item.image}
       price = {item.price}
        /> 
   ))};
   </div>
  </>
  )
}

const element = reactdom.createRoot(document.getElementById("root"));
element.render(<Greet/>)