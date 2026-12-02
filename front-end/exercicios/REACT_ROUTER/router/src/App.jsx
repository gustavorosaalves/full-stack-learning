import "./App.css";
import { OutLet } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="App">
      <Navbar />
      <OutLet />
      <p>Footer</p>
    </div>
  );
}

export default App;
