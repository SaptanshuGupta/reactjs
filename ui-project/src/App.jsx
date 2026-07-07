import React from 'react'
import Section1 from './component/section1/section1'
import Section2 from './component/section2/section2'
import Navbar from './component/section1/navbar'

const App = () => {
  const users =[
    {
      img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      tag:"Satisfied"
    },
    { img:"https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      tag:"Underserved"
    },
    { img:"https://plus.unsplash.com/premium_photo-1682608388268-d2fe94141e13?q=80&w=705&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:"",
      tag:"Underbanked"
    }
  ]
  return (
    <div>
      <Navbar />
      <Section1 users={users}/>
      
      <Section2 />  
    </div>
    
  )
}

export default App