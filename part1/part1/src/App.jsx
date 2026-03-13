import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const Hello = (props) => {
  return (
    <div>
      <p>Hello {props.name}, you are {props.age} years old</p>
    </div>
  )
}

const Footer = () =>{
  return(
    <div>
      greeting app created by <a href="#">#</a>
    </div>
  )
}

function App() {
  const friends = [
    'Peter','Maya'
  ]

  return (
    <>
      <p>{friends}</p>
    </>
  ) 
}

export default App
