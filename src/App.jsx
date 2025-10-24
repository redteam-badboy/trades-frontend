import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from 'react'
import Trades from "./pages/Trades";
import './App.css'
import Navigation from "./components/Nav";
import Home from "./pages/Home";

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Navigation/>
      {/* <Home/> */}
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/pages/home" element={<Home />} /> 
        <Route path="/pages/Trades" element={<Trades />} /> 
      </Routes>
    </Router>
    
  )
}

export default App
