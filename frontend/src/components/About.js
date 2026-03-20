import React from 'react';

const About = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-cyan-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-black text-blue-900 text-center mb-12 bg-gradient-to-r from-blue-900 to-indigo-800 bg-clip-text text-transparent">
          ABOUT US
        </h1>

        {/* Intro Paragraph */}
        <p className="text-xl md:text-2xl text-blue-900 text-center max-w-4xl mx-auto mb-16 leading-relaxed font-light">
          We are a loving community of believers dedicated to knowing Jesus, growing in faith,
          and serving others with the love of Christ. Founded in 2015, Casfeta Takwimu Ministry
          exists to be a beacon of hope and transformation in our community and beyond.
        </p>

        {/* Our Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-bold text-blue-900 mb-6">Our Story</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Casfeta Takwimu Ministry began with a simple vision: to make disciples who make disciples.
              What started as a small Bible study group has grown into a vibrant family of faith,
              united by worship, fellowship, and outreach.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Through the years, we've seen lives transformed, families restored, and communities impacted
              — all by the power of the Gospel and the grace of God working through ordinary people.
            </p>
          </div>
          <div className="order-1 md:order-2">
            {/* Placeholder for real church photo — replace with your own later */}
            <div className="bg-gradient-to-br from-blue-200 to-cyan-300 rounded-2xl h-96 shadow-2xl flex items-center justify-center text-6xl text-white font-bold">
              Church Community Photo
            </div>
          </div>
        </div>

        {/* Core Values - Mission, Vision, Beliefs */}
        <h2 className="text-4xl font-bold text-blue-900 text-center mb-12">Our Foundation</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto mb-20">
          <div className="text-center bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="w-28 h-28 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center text-5xl">
              🎯
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To make disciples of Jesus Christ who love God, love people, and serve the world.
            </p>
          </div>

          <div className="text-center bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="w-28 h-28 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center text-5xl">
              👁️
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              A world transformed by the love and truth of Jesus Christ.
            </p>
          </div>

          <div className="text-center bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition-all hover:-translate-y-2">
            <div className="w-28 h-28 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center text-5xl">
              ✝️
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Beliefs</h3>
            <p className="text-gray-700 leading-relaxed">
              We stand firmly on the authority of Scripture, the divinity of Christ,
              and salvation by grace through faith.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-2xl text-blue-900 mb-8 font-medium">
            Join us in this journey of faith.
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl py-4 px-12 rounded-full shadow-xl transition transform hover:scale-105">
            Plan Your Visit
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;