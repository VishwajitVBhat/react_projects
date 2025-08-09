import React,{useState} from 'react'


const Controlled = () => {
  const [user, setUser] = useState("")
  function update(e){
    setUser(e.target.value)
  }
  return (
    <div>
      <h1>{user}</h1>
      <input type="text" value={user} onChange={update} />
    </div>
  )
}

export default Controlled
