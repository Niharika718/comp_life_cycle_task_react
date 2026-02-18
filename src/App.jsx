// import React, { useState } from "react";
// import { useEffect } from "react";
// import Child from "./Child";

// function App(){
//   const [status,setStatus]=useState(true)
//   return (<div>parent
// <button onClick={()=>setStatus(false)}>click</button>
//     <h3>{status && <Child/>}</h3>
   
//     {/* <h1><Child/></h1> */}
//   </div>)

// }
// export default App

// ============================================================

import React, { useEffect, useState } from "react";
const App=()=>{
  const [data,setData]=useState([])
  useEffect(()=>{
 async function apiCalling() {
    let r=await fetch('https://fakestoreapi.com/products') 
    let r1=await r.json()
    console.log(r1)
    setData(r1)
  }
 apiCalling()
  },[])
 console.log(data,'data')
if (data.length==0){
  return <h1>data is loading wait</h1>
}
  return(
    <div>{data.map((item)=>{
 return(
      <div>
        <h2>{item.title}</h2>
      </div>
 )
    })}
    </div>
    )
}
export default App