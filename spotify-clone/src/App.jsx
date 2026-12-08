import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'

import ProtectedRoute from './components/ProtectedRoute'
import MusicPlayer from './components/MusicPlayer'

import { PlayerProvider } from './context/PlayerContext'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Favoritas from './pages/Favoritas'
function App() {
<ToastContainer
  position="top-right"
  autoClose={2500}
  theme="dark"
/>

  return (
    <PlayerProvider>

      <BrowserRouter>

        <Routes>

          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>

            <Route path="/" element={<Home />} />
            <Route path="/favoritas" element={<Favoritas />} />
          </Route>

        </Routes>

        <MusicPlayer />

        <ToastContainer />

      </BrowserRouter>

    </PlayerProvider>
  )
}

export default App