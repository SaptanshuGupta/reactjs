import React from 'react'
import LeftContene from './LeftContene'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className="py-3 flex items-center  h-[90vh] gap-10 px-18">
        <LeftContene />
        <RightContent users={props.users} />    
    </div>
  )
}

export default Page1Content