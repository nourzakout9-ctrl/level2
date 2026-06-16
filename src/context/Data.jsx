import { createContext, useReducer } from "react";
const Data = createContext();

const initialData = { field: "React", level: "mid", count: 0, theme: "light" };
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

export function DataProvider({ children }) {
  const [firstState, dispatch] = useReducer(reducer, initialData);

  const changeField = () => {
    dispatch({ type: "CHANGE_FEILD", newValue: "Angular" });
  };
  const changeLevel = () => {
    dispatch({ type: "CHANGE_LEVEL", newValue: "senior" });
  };
  const changeCount = () => {
    dispatch({ type: "CHANGE_COUNTER", newValue: firstState.count+1 });
  };
  const changeTheme = (newTheme) => {
    dispatch({ type: "CHANGE_Theme", newValue: newTheme });
  };
  return (
    <Data.Provider value={{ ...firstState, changeField, changeLevel, changeCount, changeTheme }}>
      {children}
    </Data.Provider>
  );
}
export default Data;
