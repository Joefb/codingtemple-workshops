import React from 'react'
import Button from './Button'

// const Navbar = ({ props }) => {
const Navbar = () => {
  return (
    <nav>
      <div className="flex justify-between navbar bg-base-100 px-4 py-2 shadow-md">
        <div>
          {/* <Button variant="secondary">{props.name}</Button> */}
          <Button variant="secondary">Bob</Button>
          <Button variant="secondary">Home</Button>
        </div>

        <h1 className="font-sans">Joes Website</h1>

        <div>
          <Button variant="secondary">Home</Button>
          <Button variant="secondary">Home</Button>
        </div>
      </div>

    </nav>
  )
}

export default Navbar
