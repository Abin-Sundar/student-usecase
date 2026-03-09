import React, { useState } from 'react'

const Studentmarks = () => {
    const [mark,setMark]=useState("");
    const[result,setResult]=useState("");
    const handleSubmit=()=>{
        setResult(mark)
    }
  return (
    <div>
        <h4>Welcome Anu,</h4><br/>
        <label>Enter your mark :</label>
        <input placeholder='Enter your mark'value={mark}onChange={(e)=>setMark(e.target.value)}></input><br/>
         <button onClick={handleSubmit}>Ok</button>
         <p>{(result>50)?"pass":"fail"}</p>


    </div>
  )
}

export default Studentmarks