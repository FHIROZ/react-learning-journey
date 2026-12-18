import { Routes, Route } from 'react-router-dom'
import HomePage from './Pages/Home'
import AboutPage from './Pages/About'
import ContactPage from './Pages/Contact'
import Navbar from './Pages/Navbar'
import UserPage from './Pages/User'
import Dashboard from './Pages/Dashboard'
import Settings from './Pages/Settings'
import Profile from './Pages/Profile'
import './App.css'

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<h1>This is Base</h1>} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/User/:name" element={<UserPage />} />

                {/* Nested Routes */}

                <Route path="/Dashboard/:name?" element={<Dashboard />}>
                    <Route path="Settings" element={<Settings />} />
                    <Route path="Profile" element={<Profile />} />
                </Route>

            </Routes>
        </>
    )
}

export default App