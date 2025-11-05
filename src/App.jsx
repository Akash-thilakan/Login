
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Register from './Register'
import Dash from './Dash'

function App() {
 

  return (
    <>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path='/dash' element={<Dash/>}/>



      </Routes>
    
    </>
  )
}

export default App
