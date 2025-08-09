// import { React } from 'react';
// import UserInfo from './Components/UserInfo';

// const App = () => {
//   const skill=["html","css","js"]
//   const address={
//     state:"karnatak",
//     city:"bengaluru"
//   }
//   const greet=()=>{
//     return "hello"
//   }

//   return(
//     <>
//     <UserInfo
//     name={"kiran"}
//     age={22}
//     skill={skill}
//     address={address}
//     greet={greet}
//     />
//         </>
//   )
// }
// export default App;


// import React from 'react';
// import Map from './Components/Map';

// const App = () => {
//   return (
//     <>
//     <Map/>
//     </>
//   )
// }

// export default App

import React from 'react'


import Short from './Components/Short'
import Controlled from './Components/Controlled'

const App = () => {
  return (
    <div>
    {/* {<Short/>} */}
    <Controlled/>
    </div>
  )
}

export default App


