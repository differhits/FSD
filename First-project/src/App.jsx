import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Car from './variable'
function App() {
<<<<<<< HEAD
  const [count, setCount] = useState(0);

=======
  const [count, setCount] = useState(4);

  const topics = ['basic', 'single page', 'rendering', 'dom', 'jsx', 'browsering']

>>>>>>> a10f562 (reacttutorial.js)
  return (
    <>
    <Car/>
      <div>
        <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>React Tutorial</h1>

      <div>
        <table border="1">
          <thead>
            <tr>
              <th>Topics</th>
            </tr>
          </thead>
          <tbody>
            {topics.map((topic, index) => (
              <tr key={index}>
                <td>{topic}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default App
