import React from 'react'
import Card from './component/Card'

const App = () => {
  return (
  
    <div className="parent">
      <Card user ="Saptanshu" age={21} img ="https://images.unsplash.com/photo-1780572961019-c6a8b740b749?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
      <Card user ="Srishty" age={26} img ="https://images.unsplash.com/photo-1781315166343-2821518bfadc?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
      <Card user ="Deepa - mom" age ={54} img ="https://images.unsplash.com/photo-1657886708649-eda40992a10f?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
      </div> 
    
  )
}

export default App;