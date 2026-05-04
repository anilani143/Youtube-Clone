import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import {Route, Routes} from "react-router-dom"
import Home from "./pages/Home/Home.jsx"
import Vedio from "./pages/Vedio/Vedio.jsx"

const App = () => {

  const [sidebar,setsidebar]=useState(false)
  console.log(sidebar)
  return (
    <div>
      <Navbar  setsidebar={setsidebar} sidebar={sidebar}/>
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar}/>}/>
         <Route path='/video/:categoryId/:videoId' element={<Vedio/>}/>
      </Routes>
    </div>
  )
}

export default App
