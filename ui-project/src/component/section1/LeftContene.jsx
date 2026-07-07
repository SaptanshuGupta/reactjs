import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Arrow from './arrow'
import HeroText from './heroText'

const LeftContene = () => {
  return (
    <div className="h-full w-1/4 flex flex-col justify-between">
    <HeroText />
    <Arrow/>
    </div>
  )
}

export default LeftContene