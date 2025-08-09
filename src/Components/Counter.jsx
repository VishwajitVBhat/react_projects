import React, {useState} from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)
    function incress(){
        setCount(count+1)
    }
    function decress(){
        setCount(count===0 ? 0 : count-1)
    }
    function reset(){
        setCount(0)
    }
  return (
   <>
   <h1>{count}</h1>
   <button onClick={incress}>increment</button>
   <button onClick={decress}>decrement</button>
   <button onClick={reset}>reset</button>
   </>
  )
}

export default Counter
