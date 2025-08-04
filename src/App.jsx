// App.js with routing (for later)
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
// import Dashboard from './components/Dashboard';

function App() {
  return (
    <BrowserRouter> 
      <Navbar />
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        
      </Routes>
    </BrowserRouter>
  );
}
export default App