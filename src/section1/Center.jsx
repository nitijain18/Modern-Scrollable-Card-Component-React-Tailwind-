import React from 'react'
import LeftCenter from './LeftCenter'
import RightCenter from './RightCenter'

const Center = (props) => {
  return (
    <div className='py-10 flex gap-10 items-center h-[90vh] px-18'>
        <LeftCenter/>
        <RightCenter users={props.users}/>
    </div>
  )
}

export default Center