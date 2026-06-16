import './App.css'
import { useState } from "react";
import "./theme.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";

function App() {
    const [field, setField] = useState("react");
    const [level, setLevel] = useState("senior");
    const [counter, setcounter] = useState(0);
      const [theme, setTheme] = useState("dark");
  return (
    <div className={`App ${theme}`}>
    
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
        <br/>
        <br/>
        <div>
          <button onClick={() => {  setTheme("light")}}
          style={{marginRight: "40px"}}>Light</button>
          <button onClick={() => { setTheme("dark") }  }
          style={{marginRight: "40px"}}>Dark</button>
            <button onClick={() => {
            setTheme("pink")
          }
          }>Pink</button>
        </div>
        <div>
          <button style={{marginTop: "30px"}}
          onClick={() => {
            setTheme(theme === "dark" ? "light" : "dark")
          }
          }> {theme === "dark" ? <FaRegSun /> : <FaMoon/>}
          </button>
        </div>
    </div>
  )
}

export default App