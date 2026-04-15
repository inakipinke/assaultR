import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Heavy from './pages/Heavy.jsx';
import Light from './pages/Light.jsx';
import Energy from './pages/Energy.jsx';
import Shotgun from './pages/Shotgun.jsx';
import Sniper from './pages/Sniper.jsx';
import HeavyDetail from './pages/HeavyDetail.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/index.html" element={<Home />} />
        <Route path="/Guns/Heavy.html" element={<Heavy />} />
        <Route path="/Guns/Light.html" element={<Light />} />
        <Route path="/Guns/Energy.html" element={<Energy />} />
        <Route path="/Guns/Shotgun.html" element={<Shotgun />} />
        <Route path="/Guns/Sniper.html" element={<Sniper />} />
        <Route path="/Guns/heavy/30-30.html" element={<HeavyDetail />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
