import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HelloWorld from './components/HelloWorld'

function App() {
  const [count, setCount] = useState(0)


  const nome = "Naharis"
  const newName = nome.toUpperCase()

  function sum(a,b){
    return a + b
  }

  function sub(a,b){
    a - b
  }

  const url = "https://tm.ibxk.com.br/2024/01/11/11093854985059.jpg"

  return (
    <>

      <div className='App'>

        <h1>Welcome</h1>
        <p>Primeiro Site com este programa</p>
        <p>Meu nome é {nome}</p>
        <p>Divisão: {10/2}</p>
        <p>Multiplicação: {10*2}</p>
        <p>Soma: {sub(10,2)}</p>
        <p>Soma: {sum(10,2)}</p>
        <img src={url} alt="My img" />
        <HelloWorld/>
        <p>{newName}</p>

      </div>

        <button onClick={() => setCount((count) => count + 1)}>
          {count}
        </button>
        
    </>
  )
}

export default App
