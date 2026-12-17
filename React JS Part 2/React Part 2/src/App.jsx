import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import MyChanneelVideos from './Components/Videos'
import StatesDemo from './Components/StatesDemo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
    <MyChanneelVideos/>
    <StatesDemo message="this prop must be used by child even passed through statedemo this is called prop drilling
    recieving prop and sending to another comp"/>
    
    </>
  )
}

export default App
