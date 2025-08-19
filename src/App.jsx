import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Portfolio from './Components/Portfolio/Portfolio'
import Contact from './Components/Contact/Contact'

const App = () => {
  return (
    <div className='app'>
        <Navbar />
        <Home />
        <About />
        <Portfolio />
        <Contact />
      
    </div>
  )
}

export default App
