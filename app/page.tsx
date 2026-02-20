'use client';
import { useState } from 'react';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const products = [
    { name: 'Nude Luxe', price: '₹1,499' },
    { name: 'Lilac Dream', price: '₹1,799' },
    { name: 'Mint Glow', price: '₹1,599' },
  ];

  return (
    <main className="bg-[#FAF9F6] text-black scroll-smooth">
      <header className="fixed w-full backdrop-blur-md bg-white/70 z-50 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Nailansh Studio</h1>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
          <nav className="hidden md:flex space-x-6 text-sm">
            <a href="#shop">Shop</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 pb-4 space-y-2">
            <a href="#shop" className="block">
              Shop
            </a>
            <a href="#about" className="block">
              About
            </a>
            <a href="#contact" className="block">
              Contact
            </a>
          </div>
        )}
      </header>

      <section className="h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-serif leading-tight">
              Your Salon-Style Manicure, Delivered.
            </h2>
            <p className="mt-6 text-gray-600">
              Luxury bespoke press-on nails handcrafted by Anshika Kaushik.
            </p>
            <a href="#shop">
              <button className="mt-8 px-8 py-3 bg-black text-white rounded-full hover:opacity-80 transition">
                Shop Collection
              </button>
            </a>
          </div>
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371"
            className="rounded-3xl shadow-xl"
            alt="Nail Art"
          />
        </div>
      </section>

      <section id="shop" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-serif mb-12 text-center">
            Best Sellers
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="group">
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b"
                    className="group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="mt-4 flex justify-between">
                  <h4>{product.name}</h4>
                  <span>{product.price}</span>
                </div>
                <a href="https://wa.me/918800584986" target="_blank">
                  <button className="mt-4 w-full py-2 bg-black text-white rounded-full hover:opacity-80">
                    Order on WhatsApp
                  </button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-[#E8DCD0]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-serif mb-6">
            The Artistry Behind Nailansh Studio
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Founded by Anshika Kaushik, Nailansh Studio delivers premium
            press-on nail designs from Village Singhola, Delhi. In partnership
            with Jugal Gautam, we create luxury manicures that last — without
            the salon visit.
          </p>
        </div>
      </section>

      <footer id="contact" className="bg-black text-white py-12 text-center">
        <p className="text-lg">Nailansh Studio</p>
        <p>Village Singhola, Delhi 110040</p>
        <p className="mt-2">
          <a href="tel:8800584986">8800584986</a> |
          <a href="mailto:nailanshstudio@gmail.com">
            {' '}
            nailanshstudio@gmail.com
          </a>
        </p>
        <p className="mt-2">@nailanshstudio</p>
      </footer>

      <a
        href="https://wa.me/918800584986"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-xl hover:scale-110 transition"
      >
        WhatsApp
      </a>
    </main>
  );
}
