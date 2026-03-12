import { useState } from 'react';
import './index.css';
import KPICards from './components/KPICards';
import ThermalHeatmap from './components/ThermalHeatmap';
import EnergyChart from './components/EnergyChart';
import ServerTable from './components/ServerTable';
import AlertsPanel from './components/AlertsPanel';
import EcoModeToggle from './components/EcoModeToggle';
import RenewableGauge from './components/RenewableGauge';
import Infographics from './components/Infographics';
import ImpactStats from './components/ImpactStats';
import ZoneGraph from './components/ZoneGraph';
import AboutEcoSync from './components/AboutEcoSync';
import EcoSyncSolutions from './components/EcoSyncSolutions';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';

function App() {
  const [selectedZone, setSelectedZone] = useState(null);

  return (
    <div className="app-wrapper">
      {/* ── Video Background ── */}
      <div className="video-background">
        <iframe
          src="https://www.youtube.com/embed/TzfnlPxCZv0?autoplay=1&mute=1&loop=1&playlist=TzfnlPxCZv0&controls=0&showinfo=0&rel=0&modestbranding=1"
          allow="autoplay; encrypted-media"
          title="Data Center Background"
        ></iframe>
      </div>

      {/* ── Header ── */}
      <header className="header">
        <div className="header-brand">
          <div className="header-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <div>
            <h1>EcoSync</h1>
          </div>
        </div>
        <div className="nav-links">
          <span>Home</span>
          <span onClick={() => document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' })}>About Us</span>
          <span onClick={() => document.getElementById('solutions')?.scrollIntoView({ behavior: 'smooth' })}>Solutions</span>
          <span onClick={() => document.getElementById('why-ecosync')?.scrollIntoView({ behavior: 'smooth' })}>Why EcoSync</span>
        </div>
        <div className="header-meta">
          <button 
            className="contact-us-btn"
            onClick={() => document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contact Us
            <svg className="contact-us-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 5l7 7m0 0l-7 7m7-7H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
          </button>
        </div>
      </header>
      
      {/* ── Hero Section (Mock) ── */}
      <div className="hero-section">
        <h2 className="hero-title" style={{ color: "lightgreen", letterSpacing: "0.1em" }}>POWER TOMORROW TODAY<br/>WITH ECOSYNC AI</h2>
        <p className="hero-sub">From cutting-edge green designs to data-center programs we're dedicated to transforming the world with every eco-friendly byte.</p>
        <button 
          className="hero-btn" 
          onClick={() => document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Get Started
          <div className="hero-btn-icon">→</div>
        </button>
      </div>

      {/* ── Main ── */}
      <main id="main-content" className="main-content">
        {/* Infographics Section */}
        <Infographics />

        {/* KPI Row */}
        <KPICards selectedZone={selectedZone} />

        {/* ── Dashboard Bento Grid ── */}
        <div className="dashboard-grid" style={{ marginTop: '1.5rem' }}>

          {/* Renewable & Eco-Mode stack */}
          <div className="col-span-4 flex-col-gap">
            <EcoModeToggle />
            <RenewableGauge />
          </div>

          {/* Alerts Area */}
          <div className="col-span-8" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1 }}>
              <AlertsPanel />
            </div>
          </div>

          {/* Table Area */}
          <div className="col-span-12" style={{ display: 'flex' }}>
            <div style={{ flex: 1 }}>
              <ServerTable selectedZone={selectedZone} />
            </div>
          </div>

          {/* Heatmap Area */}
          <div className="col-span-4" style={{ display: 'flex' }}>
            <div style={{ flex: 1 }}>
              <ThermalHeatmap selectedZone={selectedZone} onZoneSelect={setSelectedZone} />
            </div>
          </div>

          {/* Zone Graphs Area */}
          <div className="col-span-8" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1 }}>
              <ZoneGraph selectedZone={selectedZone} />
            </div>
          </div>

          {/* Impacts Stat Area */}
          <div className="col-span-12">
            <ImpactStats />
          </div>

          {/* Charts Area (Full Width) */}
          <div className="col-span-12" style={{ display: 'flex' }}>
            <div style={{ flex: 1, minHeight: '100%' }}>
              <EnergyChart />
            </div>
          </div>

        </div>

        {/* About Us Section */}
        <AboutUs />

        {/* Solutions Section */}
        <EcoSyncSolutions />

        {/* Why EcoSync Section */}
        <AboutEcoSync />

        {/* Contact Us Section */}
        <ContactUs />

      </main>

      {/* ── Footer ── */}
      <footer className="footer" style={{ marginTop: '4rem' }}>
        Clean Energy. Smarter Future. © EcoSync AI 2026
      </footer>
    </div>
  );
}

export default App;
