// import React from "react";
// import { useEffect, useState } from "react";
// const Child = () => {
//     const [count, setCount] = useState(0)
//     const [bgColor, setBgcolor] = useState('')
//     useEffect(() => {
//         console.log('comp mounted/created');
//         return()=>{
// console.log('unmounting')
//         }
//     }, []);
    
//     useEffect(() => {
//         console.log('comp updation happens with count state')
//     }, [count]);


//     useEffect(() => {
//         console.log('comp updation happens by bgcolor')
//     }, [bgColor])
//     function Updating() {
//         setBgcolor('green')
//         setCount(count + 1)
//     }
//     return <div style={{ backgroundColor: bgColor }}>child
//         <h2>helo child comp</h2>
//         <p>p tag i child</p>
//         <h1>{count}</h1>
//         <button onClick={Updating}>+</button>
//     </div>
// }
// export default Child

// =====================================================================
