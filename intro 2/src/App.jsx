import Mood from "./Mood.jsx";
import { useState, useEffect } from "react";
import MoodContext from "./MoodContext.jsx";
import "./App.css";

const songsJson = [
  { id: 1, title: "a", mood: "Happy" },
  { id: 2, title: "b", mood: "sad" },
  { id: 3, title: "c", mood: "Happy" },
  { id: 4, title: "d", mood: "sad" },
];

function App() {
  const [myMood, setMyMood] = useState("Happy");
  const [songs, setSongs] = useState([]);
  const [filteredSongs, setFilteredSongs] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("I am first useEffect!");
    setSongs(songsJson);
    setFilteredSongs(songsJson);
  }, []);

  useEffect(() => {
    const filtered = songs.filter((song) => song.mood === myMood);
    setFilteredSongs(filtered);
  }, [myMood, songs]);

  function handleCount() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return (
<>
<div className="bg-amber-50 m-auto p-4 max-w-md mt-10 rounded-lg shadow-lg">
      <Mood mood={myMood} />

      <button
        id="update-button"
        className="btn btn-primary mb-4 bg-amber-400 hover:bg-amber-500"
        onClick={() => setMyMood("sad")}
      >
        Update Mood
      </button>

      <p>Count: {count}</p>
      <button onClick={handleCount}>Update count</button>

      <ul>
        {filteredSongs.map((song) => (
          <li key={song.id}>{song.title}</li> 
        ))}
      </ul>
      </div>
</>
  );
}

export default App;