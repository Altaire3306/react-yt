import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full bg-black/50
        p-10 flex flex-col justify-between'>
        <h2 className='rounded-full bg-white w-7 text-black
        justify-center font-bold items-center flex'>{props.id+1}</h2>
        <div>
          <p className='text-lg leading-normal mb-10'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur repellendus accusantium fugit explicabo quod placeat?</p>
        
        <div className='flex justify-between'>
        <button className='bg-blue-400 text-white rounded-full px-5 py-2'>{props.tag}</button>
        <button className='bg-blue-400 text-white rounded-full px-3 py-2'><i className='ri-arrow-right-line'></i></button>
        </div>
        </div>
        </div>
  )
}

export default RightCardContent
