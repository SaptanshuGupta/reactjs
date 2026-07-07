import React from 'react'
const RightCard = (props) => {
  return (
    <div className="h-full overflow-hidden relative w-80 rounded-4xl shrink-0">
      <img className="h-full w-full object-cover" src={props.img} alt="Right Card Image" />
      <div className="absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between items-start">
        <h2 className="bg-white rounded-full h-12 w-12 flex justify-center items-center text-2xl text-black font-bold shrink-0">{props.index}</h2>
        <div className="text-black text-left">
          <p className="text-sm font-medium mb-6 text-white">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quam odio eius impedit ipsa animi! Minima!</p>
          <div className="flex items-center gap-3">
            <button className="bg-black text-white px-5 py-2 rounded-full text-xs font-semibold hover:bg-zinc-800 transition-colors duration-200">{props.tag}</button>
            <button className="bg-black text-white h-8 w-8 flex justify-center items-center rounded-full hover:bg-zinc-800 transition-colors duration-200"><i className="ri-arrow-right-line text-sm"></i></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RightCard