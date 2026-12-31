import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './Components/Header/Header'
import FormContainer from './Components/FormContainer/FormContainer'

function App() {


  return (
    <>
     <Header/>
     <div style={{
      width:"100%",
      height:"90%",
      display:"flex",
      justifyContent:"space-evenly",
      alignItems:"center",
      
     }}>
    <FormContainer/>
    
     </div>
    </>
  )
}

export default App
