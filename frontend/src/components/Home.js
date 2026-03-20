import React from 'react';

const Home = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 to-blue-950 flex flex-col items-center justify-center text-center px-6">

      <div className="mb-12">
        <img
  src="/images/hero.jpg"
  alt="Casfeta Takwimu Ministry"
  className="w-80 h-80 rounded-full object-cover border-12 border-white shadow-2xl"
/>
      </div>

      <h1 className="text-7xl md:text-9xl font-bold text-cyan-200 mb-8 drop-shadow-2xl">
        Welcome to Our Faith
      </h1>

      <p className="text-3xl md:text-4xl text-cyan-100 italic max-w-5xl">
        Your word is a lamp to my feet and a light to my path.
      </p>
    </section>
  );
};

export default Home;