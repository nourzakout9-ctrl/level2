import './App.css'
import { useState } from "react";

function App() {
    const [field, setField] = useState("react");
    const [level, setLevel] = useState("senior");
  return (
    <>
    
        <h1>My field is {field}</h1>
        <button onClick={() => {
          setField("Angular")
        }
        }>change field</button>
        <h1>I am a {level}</h1>
        <button onClick={() => {
          setLevel("mid")
        }
        }>change level</button>
    </>
  )
}

export default App