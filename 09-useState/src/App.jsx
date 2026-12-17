// const App = () => {
//   const clicked = ()=>{
//     console.log(a);
//     a++;
//     console.log(a);
//   }
//   let a=10;
//   return (
//     <div>
//       <h1>Value of a is {a}</h1>
//       <button onClick={clicked} >Click me!!</button>
//     </div>
//   )
// }

// for above error we need to use, useState

// import React from 'react'
// import { useState } from 'react'
// const App = () => {
//    const [a, setA] = useState(0)

//    function clicked(){
//       setA(2200);
//    }
//   return (
//     <div>
//        <h1>Value of a is {a}</h1>
//        <button onClick={clicked} >Click me!!</button>
//      </div>
//   )
// }
// export default App


// import React from 'react'
// import { useState } from 'react'

// const App = () => {

//   const[num, setNum] = useState(0)

//   function inc(){
//     setNum(num+1)
//   }

//   function dec(){
//     setNum(num-1)
//   }
//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={inc}>Increase</button>
//       <button onClick={dec}>Decrease</button>
//     </div>
//   )
// }
// export default App


// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   const[num, setNum] = useState({name:'aman' , age:21})

//   const click = ()=>{
//     const newNum = {...num};
//     newNum.name='ron';
//     newNum.age=21;
//     setNum(newNum)
//   }
//   return (
//     <div>
//       <h1>{num.name},{num.age}</h1>
//       <button onClick={click}>click me!!</button>
//     </div>
//   )
// }
// export default App

import React from 'react'
import { useState } from 'react'

const App = () => {
  const[num, setNum] = useState([12,13,14])

  const click = ()=>{
    const newNum = [...num];
    newNum.push(15)
    setNum(newNum)
  }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={click}>click me!!</button>
    </div>
  )
}
export default App


