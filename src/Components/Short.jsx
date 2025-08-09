// import React,{useState} from 'react'

// const Short = () => {
//   const [visibal, setvisibal] = useState(true)
//   function togal(){
//      setvisibal(!visibal)
//   }
//   return (
//     <div>
//       <h1>{visibal&&"welcome"}</h1>
//       <button onClick={togal}>{visibal?"hide":"show"}</button>
//     </div>
//   )
// }

// export default Short


// import React from 'react'

// const Short = () => {
  
//        var name=""
//   return (
//     <div>
//       <h1>{name || "Guest"}</h1>
//     </div>
//   )
// }

// export default Short

import React,{useRef,useState} from 'react'

const Short = () => {
  const handel = useRef(null)
  const [changing, setchang] = useState(true)

  function chang(){
    setchang(!changing)
    handel.current.textContent="Hello"
    handel.current.style.color="red"
  }
  return (
    <div>
      {changing?<h1 ref={handel}>Welcome</h1>:<h1 ref={handel}></h1>}
      <button onClick={chang}>Chang</button>
    </div>
  )
}

export default Short
