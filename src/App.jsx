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

const WARRIOR_HEALTH = 100
const DRAGON_HEALTH = 100
const NUM_OF_SPECIAL_ATTACK = 3

const swordSlash = new Audio('./assets/sounds/sword_slash.mp3')
const dragonBreath = new Audio('./assets/sounds/dragon_breath.mp3')
const specialAttackEffect = new Audio('./assets/sounds/special_attack.mp3')

function App() {
  const [warriorHealth, setWarriorHealth] = useState(WARRIOR_HEALTH)
  const [dragonHealth, setDragonHealth] = useState(DRAGON_HEALTH)
  const [numOfSpecialAttack, setNumOfSpecialAttack] = useState(
    NUM_OF_SPECIAL_ATTACK,
  )
  const [battleLogMessages, setBattleLogMessages] = useState([])
  const [winner, setWinner] = useState(null)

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

  const attackWarrior = (blm, nextDragonHealth) => {
    const attackDamage = getRandomValue(8, 20)
    const nextWarriorHealth = warriorHealth - attackDamage
    if (nextWarriorHealth < 0) {
      setWarriorHealth(0)
    } else {
      setWarriorHealth(nextWarriorHealth)
    }
    setTimeout(() => {
      dragonBreath.play()
      setTimeout(() => {
        dragonBreath.pause()
      }, 2000)
    }, 0)

    addBattleLog('dragon', 'attack', attackDamage, blm)

    if (nextDragonHealth <= 0 && nextWarriorHealth <= 0) {
      setWinner('draw')
    } else if (nextDragonHealth <= 0 && nextWarriorHealth > 0) {
      setWinner('warrior')
    } else if (nextDragonHealth > 0 && nextWarriorHealth <= 0) {
      setWinner('dragon')
    }
  }

  const attackDragon = () => {
    const attackDamage = getRandomValue(6, 15)
    const nextDragonHealth = dragonHealth - attackDamage
    if (nextDragonHealth < 0) {
      setDragonHealth(0)
    } else {
      setDragonHealth(nextDragonHealth)
    }

    swordSlash.play()
    const blm = addBattleLog('warrior', 'attack', attackDamage)

    attackWarrior(blm, nextDragonHealth)
  }

  const specialAttack = () => {
    setNumOfSpecialAttack(
      (prevNumOfSpecialAttack) => prevNumOfSpecialAttack - 1,
    )
    const attackDamage = getRandomValue(10, 25)
    const nextDragonHealth = dragonHealth - attackDamage
    if (nextDragonHealth < 0) {
      setDragonHealth(0)
    } else {
      specialAttackEffect.play()
      setDragonHealth(nextDragonHealth)
    }

    const blm = addBattleLog('warrior', 'special-attack', attackDamage)

    attackWarrior(blm, nextDragonHealth)
  }

  const startFight = () => {
    setWarriorHealth(WARRIOR_HEALTH)
    setDragonHealth(DRAGON_HEALTH)
    setNumOfSpecialAttack(NUM_OF_SPECIAL_ATTACK)
    setWinner(null)
    setBattleLogMessages([])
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
            <button
              className="control-icon"
              onClick={specialAttack}
              disabled={numOfSpecialAttack === 0}
            >
              <img src="./assets/img/special_attack.svg" alt="special_attack" />
              <span className="num-of-attempt">{numOfSpecialAttack}</span>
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

      {winner !== null && (
        <div className="overlap" v-if="winner">
          <div className="winner">
            <div className="text-center">
              <h3>Game Over!</h3>
              <h4>
                {winner === 'dragon'
                  ? `You Lose!`
                  : winner === 'warrior'
                    ? `You Win!`
                    : `It's a Draw!`}
              </h4>
              <button onClick={startFight} className="btn start-btn mt-4">
                Battle Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
