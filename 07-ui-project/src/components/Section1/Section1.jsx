import React from 'react'
import Page1content from './Page1content'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full text-white p-4'>
      <Page1content users={props.users} />
    </div>
  )
}

export default Section1
