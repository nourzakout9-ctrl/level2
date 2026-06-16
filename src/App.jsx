import './App.css'

function App() {
  let field = "react"
  const changeField = () => {
    console.log("hiiii")
    field = "Angular"
  }
  
  return (
    <>
        <h1>My field is {field}</h1>
        <button onClick={changeField}>change field</button>
    </>
  )
}

export default App