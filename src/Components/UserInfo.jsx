import React from "react";

const UserInfo=(props)=>{
   return(
    <>
    <h1>Name:{props.name}</h1>
    <h2>Age:{props.age}</h2>
    <h2>Skill:{props.skill.join(" ")}</h2>
    <h2>Address:{props.address.city}{props.Address}</h2>
    <h2>Function:{props.greet()}</h2>
</>
   ) 
}
export default UserInfo;