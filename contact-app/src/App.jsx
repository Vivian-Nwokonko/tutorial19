import { React } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Home } from './pages/home';
import { Dashboard } from './pages/dashboard';
import { Login } from './pages/login';
import { Register } from './pages/register';
import UpdateOnclick from './pages/firstproject';
import TextVisibility from './pages/secondproject';
import { ThemeProvider } from './utils/ThemeContext';
import { HomePage } from './pages/HomePage';
import Shaped from './pages/thirdproject';
import { Fetch } from './pages/Fetch';



function App() {


  return (
    <ThemeProvider>

      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/count' element={<UpdateOnclick />} />
          <Route path="/text" element={<TextVisibility />} />
          <Route path="/nav" element={<HomePage />} />
          <Route path="/fetch" element={<Fetch/>} />
          

          {/* Default path */}
          <Route path='*' element={<Navigate to='/' />} />
        </Routes>
      </BrowserRouter>

    </ThemeProvider>

  )
}

export default App
