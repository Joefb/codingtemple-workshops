import { useState } from 'react'
import Button from './components/Button'
import Modal from './components/Modal'
import Navbar from './components/Navbar'
import './App.css'


function App() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      {/* <Navbar buttonName="Bob" /> */}
      <Navbar buttonName="Bob" />
      <Button onClick={() => setShowModal(true)}>Modal</Button>
      <Button variant='danger'>Hooray</Button>
      <Button variant='secondary'>Click Me</Button>

      {showModal &&
        <Modal isOpen={showModal} closeModal={setShowModal} />
      }
    </>
  )
}

export default App
