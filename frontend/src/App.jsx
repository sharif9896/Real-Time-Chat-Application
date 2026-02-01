import React from 'react'
import { Outlet } from 'react-router-dom'
import Homes from './pages/Home'

const App = () => {
  return (
    <div>
      {/* <Homes /> */}
      <Outlet/>
    </div>
  )
}

export default App;