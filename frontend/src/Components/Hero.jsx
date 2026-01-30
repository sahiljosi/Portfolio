import React from "react";

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-400 to-purple-500 text-white text-center">
      <h1 className="text-5xl font-bold mb-4">Hi, I'm Sahil</h1>
      <p className="text-xl mb-6">Full Stack Developer</p>
      <button className="bg-white text-blue-600 px-6 py-2 rounded hover:bg-gray-200">Contact Me</button>
    </section>
  );
};

export default Hero;
