import { useState } from 'react'
import EnhancedSorryWebpage from './sorry'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <EnhancedSorryWebpage />
    </>
  )
}

export default App
