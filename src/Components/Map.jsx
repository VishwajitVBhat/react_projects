import React from 'react'

const Map = () => {
    const name=["manoj","aksay","kiran","rahul","sumanth","darshan"]
  return (
    <>
    <h1>List of names:</h1>
    <ul>{name.map((x)=>{
       return <li>{x}</li>
    })}
    </ul>
    </>
  )
}

export default Map
