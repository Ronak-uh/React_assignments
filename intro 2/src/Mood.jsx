import React, { useContext, useState } from 'react'
import MoodContext from './MoodContext'

const Mood = () => {
  const {mood} = useContext(MoodContext)
  return (
    <>
    <div>
        Mood: {mood}
        <button onClick={()=>{setMood("sad")}}>Set Sad</button>
        <button onClick={()=>{setMood("happy")}}>Set Happy</button>
    </div>
    </>
  )
}


export default Mood