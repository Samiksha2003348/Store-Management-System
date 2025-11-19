import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { route } from './RoterPage'

const App = () => {
  return (
    <div>
      <RouterProvider router={route}></RouterProvider>
    </div>
  )
}

export default App
