import React from 'react';
import LandingPage from './components/LandingPage';
import Menu from './components/Menu';
import Contact from './components/Contact';

function App() {
  const [view, setView] = React.useState('landing');

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm p-4">
        <nav className="container mx-auto flex justify-between">
          <h1 className="text-lg font-bold">Coffee Shop</h1>
          <div>
            <button onClick={() => setView('landing')} className="mr-4">Home</button>
            <button onClick={() => setView('menu')} className="mr-4">Menu</button>
            <button onClick={() => setView('contact')}>Contact Us</button>
          </div>
        </nav>
      </header>
      <main className="container mx-auto pt-8">
        {view === 'landing' && <LandingPage />}
        {view === 'menu' && <Menu />}
        {view === 'contact' && <Contact />}
      </main>
    </div>
  );
}

export default App;
