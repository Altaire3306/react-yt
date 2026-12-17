import React from 'react'

const App = () => {
  const onMove = (elem)=>{
    console.log(elem.clientX, elem.clientY);
  }
 

  return (
    <div>
      <input onChange={(e) => console.log(e.target.value)} placeholder='Enter your name'></input>

      <div onMouseMove={ onMove} 
      className='box'></div>
    </div>
  )
}

export default App
