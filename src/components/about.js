import React from "react";

export default function About() {
    return (
        <section
            className="relative min-h-screen w-full text-white"
            style={{
                backgroundImage: `url(${require('../images/main.png')})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            {/* Dark overlay for contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70 backdrop-blur-sm"></div>

            {/* Main content */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
                <h1 className="text-5xl font-extrabold mb-6 text-sky-300 drop-shadow-lg">
                    About Us
                </h1>

                <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-3xl mx-auto">
                    Welcome to <span className="text-sky-400 font-semibold">Nepal Property Hub</span> – your reliable platform for buying, selling, and renting real estate in Nepal. We’re committed to making your property journey easy, transparent, and secure.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    {/* Our Story */}
                    <div className="bg-white bg-opacity-90 text-slate-800 p-6 rounded-2xl shadow-md hover:shadow-2xl transition">
                        <h2 className="text-2xl font-bold text-indigo-700 mb-3">Our Story</h2>
                        <p className="text-base leading-relaxed">
                            Since 2022, our mission has been to reshape the real estate experience in Nepal. Whether you're a new home buyer or an investor, our platform connects you with verified listings and a trusted network of professionals.
                        </p>
                    </div>

                    {/* Why Choose Us */}
                    <div className="bg-white bg-opacity-90 text-slate-800 p-6 rounded-2xl shadow-md hover:shadow-2xl transition">
                        <h2 className="text-2xl font-bold text-indigo-700 mb-3">Why Choose Us</h2>
                        <ul className="list-disc pl-5 space-y-2 text-base leading-relaxed">
                            <li>Accurate, Verified Listings</li>
                            <li>Experienced Agents Across Nepal</li>
                            <li>Secure Online Booking & Support</li>
                            <li>Personalized Property Recommendations</li>
                        </ul>
                    </div>
                </div>

                {/* Team Image */}
                <div className="mt-14">
                    <img
                        src={require("../images/1.jpg")}
                        alt="Our Team Office"
                        className="w-full max-w-4xl mx-auto rounded-2xl border-4 border-sky-200 shadow-lg"
                    />
                </div>
            </div>
        </section>
    );
}
