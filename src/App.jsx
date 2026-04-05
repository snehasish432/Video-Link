import React from 'react'
import {  Routes, Route } from 'react-router-dom'

import Room from './components/Room'
import Web from './components/Web'

const App = () => {
  return (
      <Routes>
        <Route path='/' element={<Web />} />
        <Route path='/room/:id' element={<Room />} />
      </Routes>
  )
}

export default App