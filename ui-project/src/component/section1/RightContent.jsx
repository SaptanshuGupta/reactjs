import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
    console.log(props.users)
  return (
    <div className="h-full p-6 w-2/3 flex gap-3 overflow-x-auto">
      {props.users.map(function(elem, index){
        return <RightCard key={index} img={elem.img} tag={elem.tag} index={index + 1} />
      })}   
    </div>
  )
}

export default RightContent