import React, { useState } from 'react';

const Connect = () => {
  const [showFamilies, setShowFamilies] = useState(false);
  const [showWorship, setShowWorship] = useState(false);
  const [showEvangelism, setShowEvangelism] = useState(false);


  // Image arrays – replace URLs with your real /images/... paths when ready
  const familyImages = [
    { url: '/images/family1.jpg', caption: 'Family at a fellowship' },
    { url: '/images/family2.jpg', caption: 'Families sharing a meal after service' },
    { url: '/images/family3.jpg', caption: 'Getting a farewell photo after the outreach' },
    { url: '/images/family4.jpg', caption: 'Family chilling after work' },
    { url: '/images/family5.jpg', caption: 'Getting together' },
    { url: '/images/family6.jpg', caption: 'Enjoying the moment' },
  ];

  const worshipImages = [
    { url: '/images/worship1.jpg', caption: 'Deep worship' },
    { url: '/images/worship2.jpg', caption: 'Singers and musicians worshipping God' },
    { url: '/images/worship3.jpg', caption: 'Passionately worshipping' },
    { url: '/images/worship4.jpg', caption: 'Pouring and diving into presence of God' },
    { url: '/images/worship5.jpg', caption: 'Full band exalting God during service' },
    { url: '/images/worship6.jpg', caption: 'Full peak of praise' },
  ];

  const EvangelismImages = [
    { url: '/images/evangelism1.jpg', caption: 'School' },
    { url: '/images/evangelism2.jpg', caption: 'Praise during crusade' },
    { url: '/images/evangelism3.jpg', caption: 'Cleanliness at Health Center' },
    { url: '/images/evangelism4.jpg', caption: 'Old is Gold' },
     {url: '/images/evangelism5.jpg', caption: 'Overpowered by the joy of preaching' },
      {url: '/images/evangelism6.jpg', caption: 'Charity' },
  ];



  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-cyan-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-black text-center mb-12 bg-gradient-to-r from-blue-900 to-indigo-800 bg-clip-text text-transparent">
          DEPARTMENTS
        </h1>

        <p className="text-xl md:text-2xl text-blue-900 text-center max-w-4xl mx-auto mb-20 leading-relaxed font-light">
          At Casfeta Takwimu Ministry, we believe real life change happens in community.
          Join one of our groups to grow in faith, build friendships, and serve together.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">

          {/* FAMILIES */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl hover:-translate-y-3 transition-all duration-300">
            <img
              src="images/coverF.jpg"
              alt="Families"
              className="w-full h-64 object-cover"
              loading="lazy"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-4">FAMILIES</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Strengthening family bonds, faith, and relationships through fellowship and support.
              </p>
              <button
                onClick={() => setShowFamilies(!showFamilies)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transition transform hover:scale-105"
              >
                {showFamilies ? 'Hide Our Families Events ▲' : 'See Our Families Events ►'}
              </button>

              {showFamilies && (
                <div className="mt-8 animate-fade-in">
                  <h4 className="text-2xl font-bold text-blue-900 mb-6 text-center">Our Families</h4>
                  <div className="grid grid-cols-2 gap-5">
                    {familyImages.map((img, index) => (
                      <div key={index} className="rounded-xl overflow-hidden shadow-md bg-gray-50">
                        <img
                          src={img.url}
                          alt={img.caption}
                          className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <p className="text-sm text-center text-gray-700 mt-3 px-2 pb-2">{img.caption}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MARVELLOUS WORSHIPPERS */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl hover:-translate-y-3 transition-all duration-300">
            <img
              src="images/pnp.jpg"
              alt="Worship team"
              className="w-full h-64 object-cover"
              loading="lazy"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-4">MARVELLOUS WORSHIPPERS</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                A passionate, Spirit-filled team dedicated to lead worship and exalt God through music and praise.
              </p>
              <button
                onClick={() => setShowWorship(!showWorship)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transition transform hover:scale-105"
              >
                {showWorship ? 'Hide Worshippers Events ▲' : 'See Our Worshippers Events ►'}
              </button>

              {showWorship && (
                <div className="mt-8 animate-fade-in">
                  <h4 className="text-2xl font-bold text-blue-900 mb-6 text-center">Our Worship Team</h4>
                  <div className="grid grid-cols-2 gap-5">
                    {worshipImages.map((img, index) => (
                      <div key={index} className="rounded-xl overflow-hidden shadow-md bg-gray-50">
                        <img
                          src={img.url}
                          alt={img.caption}
                          className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <p className="text-sm text-center text-gray-700 mt-3 px-2 pb-2">{img.caption}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Evangelism */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl hover:-translate-y-3 transition-all duration-300">
            <img
              src="images/cover.jpg"
              alt="Youth"
              className="w-full h-64 object-cover"
              loading="lazy"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-blue-900 mb-4">EVANGELISM</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Empowering young people to grow in faith, leadership, purpose, and friendship.
              </p>
              <button
                onClick={() => setShowEvangelism(!showEvangelism)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transition transform hover:scale-105"
              >
                {showEvangelism ? 'Hide Evangelism Events ▲' : 'See Evangelism Events ►'}
              </button>

              {showEvangelism && (
                <div className="mt-8 animate-fade-in">
                  <h4 className="text-2xl font-bold text-blue-900 mb-6 text-center">Our EVANGELISM Ministry</h4>
                  <div className="grid grid-cols-2 gap-5">
                    {EvangelismImages.map((img, index) => (
                      <div key={index} className="rounded-xl overflow-hidden shadow-md bg-gray-50">
                        <img
                          src={img.url}
                          alt={img.caption}
                          className="w-full h-40 object-cover hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <p className="text-sm text-center text-gray-700 mt-3 px-2 pb-2">{img.caption}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>


          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl py-6 px-20 rounded-full shadow-2xl transition transform hover:scale-110">
            Your Warmly Welcome
          </button>
        </div>
      </div>
    </section>
  );
};

export default Connect;