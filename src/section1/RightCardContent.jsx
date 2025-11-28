import React from 'react'

const RightCardContent = (props) => {
  return (
  <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col '>
    <h2 className='bg-white text-2xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
    <div className='mt-auto'>
      <p className='text-xl leading-normal text-white mb-5'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita in labore consequuntur repudiandae beatae?</p>
    </div>
    <div className='flex justify-between'>
        <button className='bg-blue-600 text-white font-semibold px-8 py-2 rounded-full '>{props.tag}</button>
    </div>
    </div>
  )
}

export default RightCardContent