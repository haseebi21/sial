// src/app/page.tsx
"use client";
import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      {/* Heading Section */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
        Furniture Collection
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl text-center mb-8">
        Furniture brings comfort, style, and functionality to every home and
        office. From modern designs to classic styles, furniture adds beauty and
        purpose to our living spaces.
      </p>

      {/* Categories Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Living Room Furniture
          </h2>
          <p className="text-gray-600">
            Sofas, coffee tables, and TV stands that make your living space
            stylish and comfortable for family and guests.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Bedroom Furniture
          </h2>
          <p className="text-gray-600">
            Beds, wardrobes, and dressers designed to create a peaceful and
            relaxing environment for better rest.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Office Furniture
          </h2>
          <p className="text-gray-600">
            Desks, chairs, and storage solutions that bring comfort and
            productivity to your workplace.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 text-gray-500 text-sm">
        © 2025 Furniture World | All Rights Reserved
      </footer>
    </main>
  );
};

export default Home;
