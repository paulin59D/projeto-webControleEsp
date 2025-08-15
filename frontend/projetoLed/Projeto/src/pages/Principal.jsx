import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { PiHouseBold } from 'react-icons/pi';
import { MdMenu, MdClose } from 'react-icons/md';
import ControleLed from './ControleLed';
import BoiaStatus from './BoiaStatus';

export default function Principal() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div className="flex h-screen font-sans">
      {/* Sidebar */}
      <section
        className={`fixed z-30 inset-y-0 left-0 transform w-64
        bg-purple-900 text-white p-4 transition-transform duration-300
        ease-in-out md:relative md:translate-x-0 ${menuAberto ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex justify-between items-center mb-6">
          <span className="text-xl font-bold">Menu</span>
          <button className="md:hidden text-white" onClick={() => setMenuAberto(false)}>
            <MdClose className="w-8 h-8" />
          </button>
        </div>

        <nav className="space-y-4">
          <Link
            to="/ControleLed"
            onClick={() => setMenuAberto(false)}
            className="flex items-center gap-4 p-2 rounded-md hover:bg-purple-700 transition-colors"
          >
            <PiHouseBold className="text-white" />
            <span className="capitalize">Controle do LED</span>
          </Link>
          <Link
            to="/BoiaStatus"
            onClick={() => setMenuAberto(false)}
            className="flex items-center gap-4 p-2 rounded-md hover:bg-purple-700 transition-colors"
          >
            <PiHouseBold className="text-white" />
            <span className="capitalize">Status da boia</span>
          </Link>
        </nav> {/* <-- Fechando nav */}
      </section>

      {/* Main content */}
<section className="flex-1 bg-gradient-to-br from-purple-700 via-purple-500 to-blue-400 text-black w-full overflow-auto p-6">
        <header className="mb-4">
          <button className="text-purple-900 md:hidden" onClick={() => setMenuAberto(true)}>
            <MdMenu className="w-6 h-6" />
          </button>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<ControleLed />} />
            <Route path="/ControleLed" element={<ControleLed />} />
            <Route path="/BoiaStatus" element={<BoiaStatus />} /> {/* Adicionei a rota */}
          </Routes>
        </main>
      </section>
    </div>
  );
}
