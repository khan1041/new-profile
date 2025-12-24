
import React from 'react';

// 1. EXTRACT CUSTOM CSS
// In a real project, this would be in a separate CSS/SCSS/PostCSS module 
// and imported, but for a single-file component, this is the clean approach.
const customStyles = `
  /* Keyframes for the Text Shimmer Effect */
  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
  }

  /* Class for applying the shimmer effect (Simplified gradient colors) */
  .text-shimmer {
    background: linear-gradient(90deg, #1f2937 0%, #a5b4fc 20%, #ffffff 50%, #a5b4fc 80%, #1f2937 100%);
    background-size: 200% auto;
    color: #000;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 5s linear infinite;
  }

  /* Keyframes for the Subtle Cloud/Noise Background Animation */
  @keyframes cloud-scroll {
    0% { background-position: 0 0; }
    100% { background-position: -200% 0; }
  }

  /* Class for the animated background (Using a simplified noise image for conciseness) */
  .cloud-animation {
    background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="0.1"/></svg>') repeat;
    background-size: 50% 50%;
    animation: cloud-scroll 60s linear infinite;
  }
`;

// 2. REFINE CONSTANTS & COMPONENT LOGIC
const Hero = () => {
  // Use a more concise image path from the original
  const avatarSrc = 'https://res.cloudinary.com/dgzbxc1df/image/upload/v1761025510/music-app/song-images/s0v4xgb500ufftrqmsr3.png';
  const avatarAlt = "Professional Avatar";

  // 🔑 NEW: Placeholder for CV download link
  const cvLink = "/zxume.pdf";

  // Helper component for buttons to reduce JSX repetition
  const Button = ({ href, children, primary = false, download = false }) => {
    const primaryClasses = "bg-indigo-600 text-white shadow-xl hover:bg-indigo-700 transform hover:scale-105 focus:ring-indigo-500 focus:ring-opacity-50";
    // MODIFIED: Slightly adjusted secondary classes for better visibility/contrast
    const secondaryClasses = "border-2 border-indigo-400 text-indigo-200 hover:bg-indigo-700 hover:border-indigo-700 focus:ring-indigo-500 focus:ring-opacity-50";

    return (
      <a
        href={href}
        className={`px-8 py-3 text-lg font-bold rounded-lg transition duration-300 focus:ring-4 ${primary ? primaryClasses : secondaryClasses}`}
        aria-label={download ? "Download Curriculum Vitae" : `Link to ${href.substring(1)}`}
        download={download} // Apply HTML download attribute if requested
      >
        {children}
      </a>
    );
  };

  return (
    <>
      {/* Apply styles via a single, clean style tag */}
      <style>{customStyles}</style>

      <section id='hero' className="relative min-h-screen flex items-center bg-gray-900 pt-24 pb-12 overflow-hidden">

        {/* Cloud/Noise Animation Layer */}
        <div
          className="absolute inset-0 z-0 opacity-40 cloud-animation"
          aria-hidden="true"
        ></div>

        {/* Content Container */}
        <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between">

          {/* LEFT SIDE: Headline and CTA */}
          <div className="lg:w-3/5 text-center lg:text-left mb-12 lg:mb-0">

            <p className="text-xl text-indigo-400 font-semibold mb-3 tracking-widest uppercase">
              Full-Stack Web Developer
            </p>

            <h1 className="text-2xl sm:text-4xl lg:text-4xl font-black text-white leading-tight">
              {/* Text Shimmer Effect applied here */}
              <span className="block text-shimmer">I Build Seamless</span>
              <span className="block mt-2">Digital Experiences.</span>
            </h1>

            <p className="mt-8 text-lg text-gray-400 max-w-2xl lg:max-w-none mx-auto lg:mx-0">
              From the database to the browser, I engineer high-performance solutions using **React, Node, and modern cloud architecture.**
            </p>

            {/* CTA Buttons - Using the new Button Helper */}
            <div className="mt-12 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center lg:justify-start">
              {/* Primary CTA */}
              <Button href="#projects" primary>
                See Latest Projects 🚀
              </Button>

              {/* 🔑 NEW: Download CV Button */}
             

              {/* Tertiary/Contact CTA */}
              <Button href="#contact">
                Let's Talk Code
              </Button>
            </div>
          </div>

          {/* RIGHT SIDE: The Animated Avatar */}
          <div className="lg:w-2/5 flex justify-center lg:justify-end mt-12 lg:mt-0">
            {/* Avatar Container: Group for hover effects */}
            <div className="group relative w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center p-4 bg-gray-700 shadow-2xl shadow-indigo-500/50 transition-all duration-500 hover:bg-gray-800 overflow-hidden">

              {/* Avatar Image: Grayscale to Color, Scale on Hover */}
              <img
                src={avatarSrc}
                alt={avatarAlt}
                className="w-full h-full object-cover rounded-full transition-all duration-700 ease-in-out filter grayscale group-hover:grayscale-0 transform group-hover:scale-105"
              />

              {/* Blackening Overlay: Opacity increase on Hover */}
              <div
                className="absolute inset-0 rounded-full transition-opacity duration-700 bg-black opacity-0 group-hover:opacity-40"
              ></div>

              {/* CTA Text Overlay: Appears on Hover */}
              <div
                className="absolute inset-0 flex items-center justify-center rounded-full text-white text-lg font-extrabold opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <span className="p-3 bg-indigo-600 rounded-lg shadow-xl hover:scale-110 transition">HIRE ME</span>
              </div>
            </div>
          </div>

        </div>

      </section>
    </>
  );
};

export default Hero;
