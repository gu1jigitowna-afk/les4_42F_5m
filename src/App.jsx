import React from 'react'
import {useState} from 'react'

export default function App() {

    const [count, setCount] = useState(0)

    const Plus1 = () => {
       setCount(count + 1)
    }
    const Plus5 = () => {
       setCount(count + 5)
    }
    const Minus1 = () => {
       setCount(count - 1)
    }
    const Minus5 = () => {
       setCount(count - 5)
    }
    const Reset = () => {
       setCount(0)
    }

  return (
    <div>
        <h1>(Счётчик)</h1>
        <p>{count}</p>
        <button onClick={Plus1}>Plus 1</button>
        <button onClick={Plus5}>Plus 5</button>
        <button onClick={Minus1}>Minus 1</button>
        <button onClick={Minus5}>Minus 5</button>
        <button onClick={Reset}>Reset</button>
    </div>
  )
}
