import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1content = () => {
  return (
    <div className='flex py-10 justify-between h-[90vh]
    gap-5' >
      <LeftContent />
      <RightContent />
    </div>
  )
}

export default Page1content
