import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Components/Counter.jsx'
import Welcome from './Components/handler.jsx'
import Greet from './Components/handler1.jsx'
import FormExample from './Components/forHandler.jsx'
import ToggleMessage from './Components/handler2.jsx'
import Users from './Components/fetchAPI.jsx'
import Ex from './Components/useEffect.jsx'
import FocusInput from './Components/RefUseExample.jsx'
import CounterRef from './Components/ReducerUseExample.jsx'
import Parent from './Components/MemoCallback.jsx'


function App() {
  return (
    <>
      {/* <Counter />
      <Welcome />
      <Greet />
      <FormExample />
      <ToggleMessage />
      <Users />
      <Ex /> */}
      <FocusInput />
      {/* <CounterRef /> */}
      <Parent />
      <App />
    </>
  )
}

export default App

