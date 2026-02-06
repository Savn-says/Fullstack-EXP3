import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Profile from './pages/Profile'
import Skills from './pages/Skills'
import Contact from './pages/Contact'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  )
}

export default App
