import { useState } from 'react'
import './App.css'

const healthBar = (health) => {
  if (health < 0) {
    return { width: '0%' }
  } else {
    if (health <= 50) {
      return {
        width: `${health}%`,
        background: 'red',
      }
    } else {
      return {
        width: `${health}%`,
      }
    }
  }
}

const getRandomValue = (min, max) => {
  return Math.floor(Math.random() * (max - min)) + min
}

const swordSlash = new Audio('./assets/sounds/sword_slash.mp3')

function App() {
  const [warriorHealth] = useState(100)
  const [dragonHealth, setDragonHealth] = useState(100)

  const warriorHealthBar = (health = warriorHealth) => {
    return healthBar(health)
  }

  const dragonHealthBar = (health = dragonHealth) => {
    return healthBar(health)
  }

  const attackDragon = () => {
    const attackDamage = getRandomValue(6, 15)
    // check if dragon health is greater than zero first
    if (dragonHealth - attackDamage < 0) {
      setDragonHealth(0)
    } else {
      setDragonHealth((health) => health - attackDamage)
    }

    swordSlash.play()
  }

  return (
    <div className="wrapper">
      <header>
        <h1>Dragon Conqueror</h1>
      </header>
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="health">
              <div className="health-bar" style={warriorHealthBar()}>
                <span className="hp-percent">{warriorHealth} %</span>
              </div>
            </div>
            <p className="text-center">Warrior</p>
            <div className="img-container">
              <img src="./assets/gifs/warrior1.gif" alt="warrior" />
            </div>
          </div>
          <div className="col">
            <div className="health">
              <div className="health-bar" style={dragonHealthBar()}>
                <span className="hp-percent">{dragonHealth} %</span>
              </div>
            </div>
            <p className="text-center">Dragon</p>
            <div className="img-container">
              <img src="./assets/gifs/dragon1.gif" alt="dragon" />
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col controls">
            <button className="control-icon attack" onClick={attackDragon}>
              <img src="./assets/img/attack_icon.svg" alt="attack" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
