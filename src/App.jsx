import "./App.css";
import "./theme.css";
import { useReducer } from "react";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { Link } from "react-router-dom";

const initialScore = { field: "React", level: "mid", count: 0, theme: "light" };

const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FEILD":
      return { ...state, field: action.newValue };
    case "CHANGE_LEVEL":
      return { ...state, level: action.newValue };
    case "CHANGE_COUNTER":
      return { ...state, count: action.newValue };
    case "CHANGE_Theme":
      return { ...state, theme: action.newValue };

    default:
      return state;
  }
};
function App() {
  // const [score, dispatch] = useReducer(reducer, initialScore);
  const [Data, dispatch] = useReducer(reducer, initialScore);

  return (
    <div className={`App ${Data.theme}`}>
      <h1>My field is {Data.field}</h1>
      <button
        onClick={() => {
          dispatch({ type: "CHANGE_FEILD", newValue: "Angular" });
        }}
      >
        change field{" "}
      </button>
      <br />
      <br />
      <h1>My level is {Data.level} </h1>
      <button
        onClick={() => {
          dispatch({ type: "CHANGE_LEVEL", newValue: "Senior" });
        }}
      >
        change level
      </button>
      <br />
      <br />
      <button
        onClick={() => {
          dispatch({ type: "CHANGE_COUNTER", newValue: Data.count + 10 });
        }}
      >
        Counter {Data.count}
      </button>

      <br />
      <br />
      <div>
        <button
          style={{ marginRight: "40px" }}
          onClick={() => {
            dispatch({ type: "CHANGE_Theme", newValue: "light" });
          }}
        >
          Light
        </button>
        <button
          style={{ marginRight: "40px" }}
          onClick={() => {
            dispatch({ type: "CHANGE_Theme", newValue: "dark" });
          }}
        >
          Dark
        </button>
        <button
          onClick={() => {
            dispatch({ type: "CHANGE_Theme", newValue: "pink" });
          }}
        >
          Pink
        </button>
      </div>
      <div>
        <button style={{ marginTop: "30px" }}
          onClick={() => {
            dispatch({ type: "CHANGE_Theme", newValue: Data.theme === "light" ? "dark" : "light"});
          }}> {Data.theme === "light" ? <FaMoon /> : <FaRegSun />}
           
        </button>
      </div>
      <button style={{ marginTop: "30px" }}><Link to = "/Home">Go to Home page</Link></button>
    </div>
  );
}

export default App;