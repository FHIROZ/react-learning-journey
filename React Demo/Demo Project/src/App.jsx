import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ComponentOne from './Components/Component1'
import ComponentTwo from './Components/Component2'
import MemberCard from './Components/TeamMemberCard'
import team from './Components/Data.js'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <ComponentOne />
      <ComponentTwo /> */}

      {team.map((member) => {
        return (
          <MemberCard
          name ={member.name}
          role={member.role}
          exp={member.exp}
          id={member.id}
          />
        );
      })}
    </>
  )
}

export default App;
