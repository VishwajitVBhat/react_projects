import React from 'react'

const Filter = () => {
    const number=[342,8457,76,2834,4,5,75,23,45,30,65,45,73,24]
    const filtered=number.filter((x)=>{
        return x>70
    })
  return (
    <>
    <h1>Filterd Data:</h1>
    <ul>
        {
            filtered.map((x)=>{
                return <li>{x}</li>
            })
        }
        </ul></>
  )
}

export default Filter
