import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('World')

  return (
    <>
      <h1>Send en hilsen til {name}</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Skriv dit navn her"
      />
    </>
  )
}

export default App
