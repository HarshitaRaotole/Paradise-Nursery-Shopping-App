/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import ProductList from './components/ProductList.jsx';
import './App.css';
import AboutUs from './components/AboutUs.jsx';
import { Provider } from 'react-redux';
import store from './store.ts';

export default function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
  };

  return (
    <Provider store={store}>
      <div className="min-h-screen">
        {!showProductList ? (
          <div className="landing-page">
             <div className="landing-content max-w-3xl">
              <div className="mb-12">
                <h1 className="text-6xl md:text-8xl font-serif font-bold mb-4 tracking-tight drop-shadow-2xl">
                  Paradise Nursery
                </h1>
                <div className="w-32 h-1.5 bg-green-500 mx-auto rounded-full"></div>
                <p className="mt-4 text-xl md:text-2xl font-light tracking-widest uppercase opacity-90">Where Greenery Meets Serenity</p>
              </div>
              
              <AboutUs />

              <div className="mt-12">
                <button 
                  onClick={handleGetStarted}
                  className="get-started-btn cursor-pointer px-12 py-5 text-2xl font-serif shadow-2xl hover:scale-110 active:scale-95 transition-all"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="product-container animate-in fade-in slide-in-from-right-8 duration-700">
            <ProductList onNavigateHome={() => setShowProductList(false)} />
          </div>
        )}
      </div>
    </Provider>
  );
}

