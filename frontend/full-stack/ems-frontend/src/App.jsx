import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeaderComponent from './components/HeaderComponent'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'


function App() {

  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* //http://localhost:5173 */}
          <Route path='/' element={<ListEmployeeComponent />}></Route>
          {/* //http://localhost:5173/employees */}
          <Route path='/employees' element={<ListEmployeeComponent />}></Route>
          {/* //http://localhost:5173/add-employees */}
          <Route path='/add-employee' element={<EmployeeComponent />}></Route>
          {/* //http://localhost:5173/add-employees/1 */}
          <Route path='/edit-employee/:id' element={<EmployeeComponent />}></Route>
        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App
