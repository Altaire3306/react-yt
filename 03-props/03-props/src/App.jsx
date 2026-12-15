import React from 'react'
import Cards from './Components/Cards'

const App = () => {
  return (
    <div className='parent'>
    <Cards user="Ron" age={21} />
    <Cards user="Alice" age={25} />
    <Cards user="Bob" age={30} />
    </div>
 
  )
}

export default App
