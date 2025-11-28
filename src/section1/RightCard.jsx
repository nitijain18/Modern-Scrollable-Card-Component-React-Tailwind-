import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full min-w-[320px] relative rounded-4xl overflow-hidden'>
        <img className='h-full w-full object-cover' src={props.img}></img>
     
     <RightCardContent id={props.id} tag={props.tag}/>
    </div>
  )
}

export default RightCard