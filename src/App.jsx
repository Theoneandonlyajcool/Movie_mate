import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import mypics from "/images/cropped.jpg"
import Button from './components/Button'
import Card from './components/Card'

function App() {

  return (
    <>
      <div className="button__container">
        <Button name="Login" bg="yellow" />
        <Button name="Sign Up" bg="green" />
        <Button name="Download" bg="red" />
        <Button name="Delete" bg="orange" />
        <Button name="Add" bg="purple" />
        <Button name="Register" bg="pink" />
      </div>
      <div className="">Hello World</div>
      <div className="card__wrapper">
        <Card image={""} age={1} name={"John"} />
        <Card image={""} age={2} name={"Peter"} />
        <Card image={mypics} age={3} name={"pop"} />
        <Card image={""} age={4} name={"joy"} />
      </div>

    </>
  )
}

export default App
