import React from 'react'

const Reduce = () => {
    const number=[342,8457,76,2834,4,5,75,23,45,30,65,45,73,24]
    const rducedred=number.reduce((x,y)=>{
        return x+y
    })
  return (
    <div>
      { rducedred }
    </div>
  )
}

export default Reduce
