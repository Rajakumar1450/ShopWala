import React, { useState } from "react";
import Navbar from "./components/Navbar";
// import Login from './Login';
// import SingUp from './components/SingUp';
import Homepage from "./components/Homepage";
import SingUp from "./components/SingUp";
import Login from "./Login";
import { supabase } from "./client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
     const handlesingup = ()=>{

    }
    const handleLogin = async () =>{
     const { data, error } =await supabase.auth.signInWithPassword({
     email: 'example@email.com',
     password: 'example-password',
})
    }
    const [LoginData , setLoginData]=useState({

    })
  return (

    <>
    <Router>
      <Navbar />
      <div className="container my-3"></div>
      <Routes>
        <Route exact path="/login" element={<Login handleLogin={handleLogin}/>} />
        <Route exact path="/register" element={<SingUp handlesingup={handlesingup}/>} />
        <Route exact path="/" element={<Homepage />} />x
      </Routes>
    </Router>
    </>
  );
}

export default App;
