import React from 'react'

const Cards = (props) => {
  return (
        <div className='card'>
        <h1>{props.user}</h1>
        <p>Hello, I am {props.user}, {props.age} !</p>
        <img src='https://images.unsplash.com/photo-1796190748254-067219f493a3?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' alt={props.user} />
        <button>Click Me</button>
      </div>
  )
}



export default Cards


