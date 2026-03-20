import React, { useState } from 'react';

const Services = () => {
  const [showEvents, setShowEvents] = useState(false);

  return (
    <section className="py-20 bg-cyan-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-6xl font-bold text-blue-900 text-center mb-16">SERVICES</h2>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Sermons Card - with working YouTube button (replace URL!) */}
          <div className="bg-white rounded-3xl shadow-2xl p-12 flex items-center space-x-10">
            <img
              src="https://thumbs.dreamstime.com/b/open-bible-glass-desk-glowing-cross-purple-background-111747756.jpg"
              alt="Sermons"
              className="w-40 h-40 rounded-full object-cover shadow-xl"
            />
            <div className="flex-1">
              <h3 className="text-4xl font-bold text-blue-900 mb-6">Sermons</h3>
              <p className="text-xl text-gray-700 mb-4">
                Listen to our latest sermons and spiritual teachings
              </p>
              <p className="text-lg text-orange-600 font-medium mb-8">
                Subscribe to our YouTube channel for weekly updates!
              </p>
              <a
                href="https://www.youtube.com/@CASFETATAKWIMU"  // ← PUT YOUR REAL CHANNEL URL HERE
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-12 rounded-full text-xl shadow-lg transition transform hover:scale-105"
              >
                View More on YouTube →
              </a>
            </div>
          </div>

          {/* Events Section - Big button that expands */}
          <div className="space-y-8">
            <h3 className="text-5xl font-bold text-blue-900 text-center mb-8">Events</h3>

            <div className="text-center">
              <button
                onClick={() => setShowEvents(!showEvents)}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-2xl py-6 px-16 rounded-full shadow-2xl transition transform hover:scale-105"
              >
                {showEvents ? 'Hide Events ▼' : 'View All Events ►'}
              </button>
            </div>

            {/* Expandable Events List */}
            {showEvents && (
              <div className="mt-12 space-y-12 animate-fadeIn">
                {/* Upcoming Events */}
                <div className="bg-white rounded-3xl shadow-xl p-10">
                  <h4 className="text-3xl font-bold text-blue-900 mb-8 text-center">Upcoming Events</h4>
                  <ul className="space-y-6 text-left text-lg text-gray-700">
                    <li className="border-l-4 border-orange-500 pl-6">
                      <strong>Tuesday Worship Service</strong> — Every Tuesday @ 19:00 PM
                    </li>
                    <li className="border-l-4 border-orange-500 pl-6">
                      <strong>Midweek Bible Study</strong> — Wednesdays @ 7:00 PM
                    </li>
                    <li className="border-l-4 border-orange-500 pl-6">
                      <strong>Youth Fellowship</strong> — Fridays @ 6:00 PM
                    </li>
                    <li className="border-l-4 border-orange-500 pl-6">
                      <strong>Community Outreach</strong> — January 18, 2026 @ 9:00 AM
                    </li>
                  </ul>
                </div>

                {/* Past Events Gallery */}
                <div className="bg-white rounded-3xl shadow-xl p-10">
                  <h4 className="text-3xl font-bold text-blue-900 mb-8 text-center">Past Events Highlights</h4>
                  <div className="grid grid-cols-2 gap-6">
                    <img src="https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=1820791391850329&get_thumbnail=1" alt="Worship & Baptism" className="rounded-xl shadow-lg hover:scale-105 transition" />
                    <img src="https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=10233133551386082" alt="Baptism Celebration" className="rounded-xl shadow-lg hover:scale-105 transition" />
                    <img src="https://www.fellowshipbiblechurch.org/wp-content/uploads/2025/10/3.31.24-FBCTN-Baptisms-99-1024x576.jpg" alt="Community Fellowship" className="rounded-xl shadow-lg hover:scale-105 transition" />
                    <img src="https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=1190965989741586" alt="Night of Worship" className="rounded-xl shadow-lg hover:scale-105 transition" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;