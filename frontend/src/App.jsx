import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import Features from './components/Features/Features';
import Dashboard from './components/Dashboard/Dashboard';
import HowItWorks from './components/HowItWorks/HowItWorks';
import Counterfeit from './components/Counterfeit/Counterfeit';
import ContactForm from './components/ContactForm/ContactForm';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Dashboard />
        <HowItWorks />
        <Counterfeit />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;