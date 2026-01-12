import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('World')

  return (
    <>
      <h1>Send a greeting to {name}</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter a name"
      />
    </>
  )
}

export default App
