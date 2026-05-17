import React from 'react';

const AboutUs = () => {
  return (
    <div className="about-us-container p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg animate-in fade-in zoom-in duration-500">
      <h2 className="text-3xl font-serif font-bold text-green-800 mb-4">Our Mission</h2>
      <p className="text-gray-700 leading-relaxed mb-4">
        At Paradise Nursery, we believe that every home deserves a touch of nature. Our mission is to provide the highest quality houseplants that not only beautify your space but also purify your air and enhance your well-being.
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">
        Founded in 2023, we specialize in a wide range of exotic and locally-sourced plants. Whether you are a seasoned plant parent or just starting your green journey, our expert team is here to guide you every step of the way.
      </p>
      <div className="bg-green-100 p-4 rounded-xl border-l-4 border-green-600 italic text-green-800">
        "Plants are more than just decor; they are living, breathing companions that bring peace and tranquility to our busy lives."
      </div>
    </div>
  );
};

export default AboutUs;
