import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import './App.css'

function App() {
  return (
    <>
      <Header/>
      <Hero/>
    </>
  )
}

export default App