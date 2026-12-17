import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = (props) => {
  return (
    <div className='flex py-10 justify-between h-[90vh]
    gap-5' >
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  )
}

export default Page1content
