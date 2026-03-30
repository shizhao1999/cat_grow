import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Plus, Cat, Calendar, Image as ImageIcon, Settings } from 'lucide-react';
import HomePage from './pages/HomePage';
import CatDetailPage from './pages/CatDetailPage';
import AddCatPage from './pages/AddCatPage';
import AddRecordPage from './pages/AddRecordPage';
import DiaryPage from './pages/DiaryPage';
import { useLocalStorage } from './hooks/useLocalStorage';

function Navigation() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-pink-100 flex justify-around items-center h-16 px-4 pb-safe z-50">
      <Link to="/" className={`flex flex-col items-center space-y-1 ${isActive('/') ? 'text-primary' : 'text-gray-400'}`}>
        <Home size={20} />
        <span className="text-xs">首页</span>
      </Link>
      <Link to="/add-cat" className={`flex flex-col items-center space-y-1 ${isActive('/add-cat') ? 'text-primary' : 'text-gray-400'}`}>
        <Plus size={20} />
        <span className="text-xs">添加猫咪</span>
      </Link>
      <Link to="/diaries" className={`flex flex-col items-center space-y-1 ${isActive('/diaries') ? 'text-primary' : 'text-gray-400'}`}>
        <ImageIcon size={20} />
        <span className="text-xs">日记</span>
      </Link>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen pb-20 bg-[#FFF9F9]">
        <header className="sticky top-0 bg-white/80 backdrop-blur-md z-40 px-6 py-4 border-b border-pink-50">
          <h1 className="text-xl font-bold text-gray-800 flex items-center">
            <span className="text-2xl mr-2">🐾</span> 喵生活
          </h1>
        </header>

        <main className="px-4 py-6 max-w-lg mx-auto">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cat/:id" element={<CatDetailPage />} />
            <Route path="/add-cat" element={<AddCatPage />} />
            <Route path="/edit-cat/:id" element={<AddCatPage />} />
            <Route path="/cat/:catId/add-record/:type" element={<AddRecordPage />} />
            <Route path="/diaries" element={<DiaryPage />} />
          </Routes>
        </main>

        <Navigation />
      </div>
    </Router>
  );
}

export default App;
