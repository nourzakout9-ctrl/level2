import "./App.css";
import "./theme.css";
// import { useReducer } from "react";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { Link } from "react-router-dom";
import {useContext } from "react";
import Data from "./context/Data";


//const initialScore = { field: "React", level: "mid", count: 0, theme: "light" };

//const reducer = (state, action) => {
//  switch (action.type) {
  //  case "CHANGE_FEILD":
  //    return { ...state, field: action.newValue };
  //  case "CHANGE_LEVEL":
    //  return { ...state, level: action.newValue };
  //  case "CHANGE_COUNTER":
    //  return { ...state, count: action.newValue };
  //  case "CHANGE_Theme":
  //    return { ...state, theme: action.newValue };

  //  default:
    //  return state;
//  }
//};
function App() {
  // const [score, dispatch] = useReducer(reducer, initialScore);
  //const [Data, dispatch] = useReducer(reducer, initialScore);
  const {field , level , count , theme, changeField, changeLevel, changeCount, changeTheme } = useContext(Data);
  return (
    <div className={`App ${theme}`}>
      <h1>My field is {field}</h1>
      <button
        onClick={() => {
          changeField()
        }}
      >
        change field{" "}
      </button>
      <br />
      <br />
      <h1>My level is {level} </h1>
      <button
        onClick={() => {
        changeLevel()
        }}
      >
        change level
      </button>
      <br />
      <br />
      <button
        onClick={() => {
        changeCount()
        }}
      >
        Counter {count}
      </button>

      <br />
      <br />
      <div>
        <button
          style={{ marginRight: "40px" }}
          onClick={() => {
          changeTheme("light")
          }}
        >
          Light
        </button>
        <button
          style={{ marginRight: "40px" }}
          onClick={() => {
          changeTheme("dark")
          }}
        >
          Dark
        </button>
        <button
          onClick={() => {
          changeTheme("pink")
          }}
        >
          Pink
        </button>
      </div>
      <div>
        <button style={{ marginTop: "30px" }}
          onClick={() => {
          //  dispatch({ type: "CHANGE_Theme", newValue: Data.theme === "light" ? "dark" : "light"});
          changeTheme(theme === "light" ? "dark" : "light")
          }}> {theme === "light" ? <FaMoon /> : <FaRegSun />}
           
        </button>
      </div>
      <button style={{ marginTop: "30px" }}><Link to = "/Home">Go to Home page</Link></button>
    </div>
  );
}

export default App;