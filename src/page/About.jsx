
import React from "react";
// Import icons for visual flair
import { Code, Download, Mail, User, Send } from 'lucide-react';

export default function About() {
  const name = "Shimul";
  const role = "Full Stack Web Developer";
  const email = "skshimul79977007@gmail.com";
  const techStack = [
    "React", "next.js" ,"TypeScript", "Tailwind CSS", "Node.js", "Express",
    "MongoDB", "PostgreSQL",  "Redis"
  ];
  
  return (
    // Outer container: Simulating a dark/black background environment.
    // bg-gray-950 is nearly black. The main card uses transparency.
    <div id="about" className="min-h-screen bg-gray-950 py-12">
      <section
        aria-labelledby="about-heading"
        // Card style: Wide, centered, using a dark transparent background (black/blue mix)
        // Text is primarily white and light blue for contrast.
        className="max-w-5xl mx-auto p-8 sm:p-12 bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-2xl shadow-blue-900/50"
      >
        <h1 id="about-heading" className="sr-only">
          About {name}
        </h1>

  

          {/* Right Column: Bio, Tech Stack, and Secondary Info */}
          <div className="flex-1 space-y-8">
            {/* Professional Summary */}
            <div>
              <h3 className="text-2xl font-bold text-blue-400 mb-3 border-b border-blue-700 pb-2">
                Professional Summary
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg mb-4">
              Software developer specialized in the MERN stack, focused on bridging the gap between functional logic and aesthetic design. 
              Skilled in building end-to-end applications from database schema design to polished UI implementation using DaisyUI. Committed 
              to creating fast, accessible, and user-centric web experiences through continuous learning and modern development practices.
              </p>

              <p className="text-md text-gray-400 italic">
             
              </p>
            </div>
            
            {/* Tech Stack Expertise */}
            <div>
    <h3 className="text-2xl font-bold text-blue-400 mb-4 flex items-center border-b border-blue-700 pb-2">
                <Code className="w-5 h-5 mr-2" /> Tech Stack Expertise
              </h3>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-sm px-4 py-1.5 rounded-full bg-blue-800 text-blue-200 border border-blue-600 font-medium hover:bg-blue-700 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Email Contact */}
            <div className="pt-4 border-t border-blue-800">
            
            </div>
          </div>
      </section>
    </div>
  );
}
