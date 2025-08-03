import React, { useState } from 'react';

function App() {
  const [bgImage, setBgImage] = useState('/emerald.webp');

  const handleHover = (image) => setBgImage(image);
  const resetBg = () => setBgImage('/emerald.webp');

  return (
    <main className="text-white font-serif" style={{
      backgroundImage: `url(${bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh'
    }}>
      <header className="bg-white bg-opacity-80 text-center py-6 shadow-md text-gray-900">
        <h1 className="text-4xl font-bold tracking-widest">JEWELS BY JAI</h1>
        <nav className="mt-2 text-lg space-x-6">
          <a href="#" className="hover:text-black">About Us</a>
          <a href="#" className="hover:text-black">Contact Us</a>
        </nav>
      </header>

      <section className="flex flex-col justify-center items-center text-center py-40 bg-black bg-opacity-40">
        <p className="text-xl mb-6">Timeless Luxury in Ruby, Emerald & Sapphire</p>
        <div className="space-x-6 text-lg font-medium">
          <button
            className="hover-btn hover-ruby px-4 py-2"
            onMouseEnter={() => handleHover('/ruby.jpeg')}
            onMouseLeave={resetBg}
          >
            Explore Ruby
          </button>
          <button
            className="hover-btn hover-emerald px-4 py-2"
            onMouseEnter={() => handleHover('/emerald.webp')}
            onMouseLeave={resetBg}
          >
            Explore Emerald
          </button>
          <button
            className="hover-btn hover-sapphire px-4 py-2"
            onMouseEnter={() => handleHover('/sapphire.jpeg')}
            onMouseLeave={resetBg}
          >
            Explore Sapphire
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
