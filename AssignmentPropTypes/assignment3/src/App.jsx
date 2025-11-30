import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserCard from './Components/UserCards'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <UserCard name="Ronak" age={20} />
      <UserCard name="Sourabh" age={19} />
    </div>
    </>
  )
}

export default App
