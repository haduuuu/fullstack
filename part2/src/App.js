import { use, useState } from "react"
const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>)
}
const Staticsline = (props) => {
  return (
    <p>{props.text}{props.value}</p>
  )
}
const Statistics = (props) => {
  const { good, neutral, bad } = props

  // If no feedback is given
  if (good === 0 && neutral === 0 && bad === 0) {
    return <p>No feedback given</p>
  }
  return (
    <div>
      <Staticsline text="good" value={good} />
      <Staticsline text='neutral' value={neutral} />
      <Staticsline text='bad' value={bad} />
      <Staticsline text="average" value={props.average}></Staticsline>
    </div>
  )
}


const App = () => {
  const [good, setgood] = useState(0)
  const [neutral, setneutral] = useState(0)
  const [bad, setbad] = useState(0)
  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={() => setgood(good + 1)} text="good" />
      <Button onClick={() => setneutral(neutral + 1)} text="neutral" />
      <Button onClick={() => setbad(bad + 1)} text="bad" />
      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad} average={(good + neutral + bad) / 3} />
    </div>
  )
}
export default App;

const Hello = (props) => {

  console.log(props)
  return (
    <div>
      <p>

        Hello {props.name}, you are {props.age} years old
      </p>
    </div>
  )
}

const App2 = () => {

  const name = 'Peter'
  const age = 10

  return (
    <div>
      <h1>Greetings</h1>

      <Hello name='Maya' age={26 + 10} />
      <Hello name={name} age={age} />
      <Hello name={name} />
    </div>
  )
}