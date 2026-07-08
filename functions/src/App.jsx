// import React from 'react'

// const App = () => {
//   function inputChanging(elem){
//     console.log(elem);
//   }
//   return (
//     <input 
//     onChange={function(elem){
//       console.log(elem.target);
//     }}
//     type= "text"
//     placeholder="type something"
//     />
//   )
// }
// export default App



import React from 'react'

const App = () => {
  const pageScroll=()=>{
    console.log("scrolling");
  }
  return (
    <div onWheel={pageScroll}>
      <div className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
  )
}

export default App