// import React,{useState} from 'react'

// const Rendering = () => {
//     const [isLoggedIn, setisLoggedIn] = useState(true)
//     function togal(){
//         setisLoggedIn(!isLoggedIn)
//     }
//     let massage=""
//     if(isLoggedIn){
//         massage=<h1>Wecome you are got logged In</h1>
//     }else{
//         massage=<h1>get loggedIn first</h1>
//     }
//   return (
//     <div>
//       <h1>{massage}</h1>
//       <button onClick={togal}>{isLoggedIn ? "Logout":"Login"}</button>
//     </div>
//   )
// }

// export default Rendering
import React, {useState} from 'react'



const Rendering = () => {
    const [isOn, setisOn] = useState(false)
    function switching(){
        setisOn(!isOn)
    }
    
  return (
    <div>
      <img src={isOn ? "images/bulbOn.jpg" : "images/bulbOff.jpg"} alt="bulb_image" />
      <button onClick={switching}>{isOn?"OFF":"ON"}</button>
    </div>
  )
}

export default Rendering

