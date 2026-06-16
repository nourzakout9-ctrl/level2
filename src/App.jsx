import './App.css'
import { useState } from "react";

function App() {
    const [field, setField] = useState("react");
    const [level, setLevel] = useState("senior");
    const [counter, setcounter] = useState("0");
  return (
    <>
    
        <h1>My field is {field}</h1>
        <button onClick={() => {
          setField("Angular")
        }
        }>change field</button>
        <br/>
        <br/>
        <h1>I am a {level}</h1>
        <button onClick={() => {
          setLevel("mid")
        }
        }>change level</button>
        <br/>
        <br/>
        <button onClick={() => {
          setcounter(counter+10)
        }
        }>Counter {counter}</button>
    </>
  )
}

export default App