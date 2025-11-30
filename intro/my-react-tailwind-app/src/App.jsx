import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Logo from "./Components/Header/logo"
import NavMenu from './Components/Header/navMenu'

function App() {

  return (
    <>
    <div className="flex items-center justify-between p-4 bg-gray-800 text-shadow-white">
      <Logo />
      <NavMenu />
    </div>

    </>
  );
}

export default App
