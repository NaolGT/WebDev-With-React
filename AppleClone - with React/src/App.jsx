import React from 'react'
import NavBar from './Components/NavBar/NavBar'
import Hero from './Components/Hero/Hero'
import Sec2 from './Components/Sec2/Sec2'
import Sec3 from './Components/Sec3/Sec3'
import Sec4 from './Components/Sec4/Sec4'

const App = () => {
  
  // const buy = document.querySelectorAll(".btn-black");

  // buy.forEach(btn=>{
  //   btn.addEventListener("click", event=>{
  //     incr;
  //   })
  // })


  return (
    <div>
      <NavBar/>
      <Hero/>
      <Sec2/>
      <Sec3/>
      <Sec4/>
    </div>
  )
}

export default App
