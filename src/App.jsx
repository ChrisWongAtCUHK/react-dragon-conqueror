import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [warriorHealth] = useState(100)
  const warriorHealthBar = useRef({ width: '100%' })

  return (
    <div className="wrapper">
      <header>
        <h1>Dragon Conqueror</h1>
      </header>
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="health">
              <div className="health-bar" style={warriorHealthBar}>
                <span className="hp-percent">{warriorHealth} %</span>
              </div>
            </div>
            <p className="text-center">Warrior</p>
            <div className="img-container">
              <img src="./assets/gifs/warrior1.gif" alt="warrior" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
