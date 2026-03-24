import React from "react";
function home() {
    return (
        <> 
         <section className="min-h-screen flex items-center justify-center bg-black px-6">
            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

                {/* LEFT */}
                <div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                        Hi, I'm <br />
                         <span className="block mt-3 text-[#a78bfa] text-5xl md:text-7xl">Siddharth Wakchaure</span>
                    </h1>

                    <p className="text-white text-lg mb-6">
                        I am a passionate developer who loves building modern web applications
                        using React and Tailwind CSS.
                    </p>

                    <button className="bg-[#a78bfa] text-white px-6 py-3 rounded-lg hover:bg-[#c084fc] transition">
                        Get Started
                    </button>
                </div>   

                </div>
                </section>    
                </>
            )
}
export default home;