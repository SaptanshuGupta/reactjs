
import React,{useState} from 'react'

const App = () => {
  const [num,setNum]=useState(0); 
  function increaseNum(){
    setNum(num+1);

  }
  function decreaseNum(){
    setNum(num-1);

  }
  function increaseBy5(){
    setNum(num+5);
  }


  return (
    <div>
      <h1>{num}</h1>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={increaseNum}>increase</button>
      <button onClick={increaseBy5}>increase by 5</button>
    </div>
  )
}

export default App