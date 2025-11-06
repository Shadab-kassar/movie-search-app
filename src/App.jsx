import React from 'react';    
import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar';
import Data from './components/Data';
import Plot from './components/Plot';
import Footer from './components/Footer';
import { BrowserRouter, Route, Routes } from "react-router";

function App() {
  const [title, setTitle] = useState("batman")

  const changeTitle=(values)=>{
    setTitle(values);
  }

  return (
    <>
    <BrowserRouter>
      <Navbar changeTitle={changeTitle} />
      <Routes>
        <Route path="/" element={<Data title={title} /> } />  
        <Route path='/about/:title' element={<Plot  />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
