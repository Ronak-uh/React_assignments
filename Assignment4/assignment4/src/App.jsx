import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LoginStatus from './Components/LoginStatus'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <LoginStatus />
    </div>
    </>
  )
}

export default App
