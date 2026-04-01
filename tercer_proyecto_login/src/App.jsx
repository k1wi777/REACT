import React from "react";
// import "./App.css";
import Header from "./components/Header/Header.jsx";
import Login from "./components/Login/Login.jsx";

function App() {
  return (
    <div className="bg-[#f7f5f9] font-sans flex flex-col items-center justify-center ">
      <Header></Header>
      <Login></Login>
      
    </div>
  );
}

export default App;
