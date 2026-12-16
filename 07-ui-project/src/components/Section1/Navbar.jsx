import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-red-500 text-white p-4
    flex items-center justify-between py-5 px-16'>
      <h4 className='bg-black text-white border-2
      rounded-full px-3 py-2'>Target Audience</h4>
      <button className='bg-gray-400 px-3 py-2 rounded-full
      tracking-wider text-sm'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
