import { useState } from "react";
import Products from "./Components/Products";

function App() {
  const [name, setName] = useState("");
  const changeName = (event) => {
    setName(event.target.value);
  };
  return (
    <>
      <h1>Domaci 3</h1>
      <input onChange={changeName} type="text" placeholder="Enter your name" />
      {name}
      <Products />
    </>
  );
}

export default App;
