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
const dragonBreath = new Audio('./assets/sounds/dragon_breath.mp3')

function App() {
  const [warriorHealth, setWarriorHealth] = useState(100)
  const [dragonHealth, setDragonHealth] = useState(100)
  const [battleLogMessages, setBattleLogMessages] = useState([])

  const warriorHealthBar = (health = warriorHealth) => {
    return healthBar(health)
  }

  const dragonHealthBar = (health = dragonHealth) => {
    return healthBar(health)
  }

  const addBattleLog = (who, what, value, blm = battleLogMessages) => {
    const tempBlm = [...blm]
    tempBlm.unshift({
      attacker: who,
      actionType: what,
      actionValue: value,
    })

    setBattleLogMessages(tempBlm)

    return tempBlm
  }

  const attackWarrior = (blm) => {
    const attackDamage = getRandomValue(8, 20)
    if (warriorHealth - attackDamage < 0) {
      setWarriorHealth(0)
    } else {
      setWarriorHealth((prevHealth) => prevHealth - attackDamage)
    }
    setTimeout(() => {
      dragonBreath.play()
      setTimeout(() => {
        dragonBreath.pause()
      }, 2000)
    }, 0)

    addBattleLog('dragon', 'attack', attackDamage, blm)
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
    const blm = addBattleLog('warrior', 'attack', attackDamage)

    attackWarrior(blm)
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
        <div className="row mt-5">
          <div className="container">
            <h4 className="text-center">Battle Logs</h4>
            <ul className="col-md-5 logs">
              {battleLogMessages.map((logMessage, index) => {
                return (
                  <li key={index} className="text-center">
                    <span className={logMessage.attacker}>
                      <img
                        src={`./assets/gifs/${logMessage.attacker}1.gif`}
                        alt={logMessage.attacker}
                        className="img-icon"
                      />
                    </span>
                    {logMessage.actionType === 'attack' && (
                      <span>
                        attack and deals
                        <span className="log-damage">
                          {logMessage.actionValue} of damage
                        </span>
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
