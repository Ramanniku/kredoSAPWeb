import React from "react";
import "./App.css";
import Navbar from "./Utility/Navbar";
import DashboardFooter from "./Utility/Footer";
import HomePage from "./pages/Home";

// import { useSelector, useDispatch } from "react-redux";

// import { setUser } from "./Features/authSlice";


function App() {

  return (
    <div
      className="  h-full glass-effect bg-blue-50 bg-cover bg-center bg-no-repeat"
      
    >
      <Navbar />
      <HomePage/>
  
      <DashboardFooter/>
    </div>
  );
}

export default App;
