import { useState } from 'react'
import StatCard from './components/StatCard'
import './App.css'

function App() {

  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [showTips, setShowTips] = useState(true);

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <header>
        <h1>Welcome to the React App</h1>
      </header>

      <button className="btn" onClick={() => setDarkMode(!darkMode)}>
        Theme: {darkMode ? 'Dark' : 'Light'}
      </button>

      <main className="container">
        <div className="panel">
          <h2>Counter:</h2>
          <p className="bigNumber">{count}</p>
          <div className="row">
            <button className="btn" onClick={() => setCount(count - 1)}>-1</button>
            <button className="btn primary" onClick={() => setCount(count + 1)}>+1</button>
            <button className="btn" onClick={() => setCount(0)}>Reset</button>
          </div>
          <p className="muted">
            In React, changing state automatically updates the UI.
          </p>
        </div>

        <div className="grid">
          <StatCard title='Current Count' value={count} />
          <StatCard title='Double Count' value={count * 2} />
        </div>

        {/*     <div className="panel"> */}
        {/*       <div className="row spaceBetween"> */}
        {/*         <h2>Tips Panel</h2> */}
        {/*         <button className="btn" onClick={() => setShowTips(!showTips)}>{showTips ? 'Hide' : 'Show'}</button> */}
        {/*       </div> */}
        {/*       {showTips ? ( */}
        {/*         <ul className="list"> */}
        {/*           <li>Components are reuseabel</li> */}
        {/*           <li>Props are inputs to a component</li> */}
        {/*           <li>State is data that can change</li> */}
        {/*         </ul> */}
        {/*       ) : ( */}
        {/*         <p className=>Panel Hidden</p> */}
        {/**/}
        {/*      )} */}
        {/* </div> */}
      </main >
    </div >
  )
}

export default App
