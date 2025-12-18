
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Mountain, 
  Train, 
  Map as MapIcon, 
  Wallet, 
  Menu, 
  X, 
  ChevronRight,
  Compass,
  Heart,
  Camera,
  MessageCircle
} from 'lucide-react';
import Home from './pages/Home';
import Journey from './pages/Journey';
import Exploration from './pages/Exploration';
import RouteMap from './pages/RouteMap';
import Tracker from './pages/Tracker';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home', icon: Mountain },
    { path: '/journey', label: 'The Journey', icon: Train },
    { path: '/exploration', label: 'Exploration', icon: Compass },
    { path: '/map', label: 'Route Map', icon: MapIcon },
    { path: '/tracker', label: 'Expenses', icon: Wallet },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tighter text-stone-900 serif">NEPAL'24</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-sky-600 ${
                  location.pathname === link.path ? 'text-sky-600' : 'text-stone-600'
                }`}
              >
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Button */}
          <button 
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 py-4 px-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 text-stone-700 font-medium"
            >
              <link.icon className="w-5 h-5" />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col pt-16">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/exploration" element={<Exploration />} />
            <Route path="/map" element={<RouteMap />} />
            <Route path="/tracker" element={<Tracker />} />
          </Routes>
        </main>
        
        <footer className="bg-stone-900 text-stone-400 py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-white text-2xl serif mb-2">Nepal Trip 2024</h2>
              <p className="max-w-xs">A digital diary documenting the beauty, the hustle, and the peace of Nepal.</p>
            </div>
            <div className="flex space-x-6">
              <Link to="/tracker" className="hover:text-white flex items-center gap-1"><Wallet size={18} /> Budget</Link>
              <Link to="/map" className="hover:text-white flex items-center gap-1"><MapIcon size={18} /> Route</Link>
              <Link to="/exploration" className="hover:text-white flex items-center gap-1"><Compass size={18} /> Explore</Link>
            </div>
            <div className="text-sm">
              © 2024 Created for the Journey of a Lifetime.
            </div>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
