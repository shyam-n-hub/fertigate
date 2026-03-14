import { MdRocketLaunch, MdVisibility, MdBiotech, MdEco } from 'react-icons/md';

export default function About() {
  return (
    <div className="page-container">
      <div className="about-hero">
        <h1>About FertiGate</h1>
        <p>
          We are building the future of agriculture with smart IoT-powered fertigation systems that help farmers grow more with less.
        </p>
      </div>

      <div className="about-sections">
        <div className="about-card">
          <h3><MdRocketLaunch color="#2E7D32" /> Our Mission</h3>
          <p>
            To empower farmers worldwide with accessible, intelligent fertigation technology that maximizes crop yield while conserving precious water and fertilizer resources. We believe every farmer deserves access to precision agriculture tools.
          </p>
        </div>

        <div className="about-card">
          <h3><MdVisibility color="#1976D2" /> Smart Farming Vision</h3>
          <p>
            We envision a future where every farm is connected, monitored, and optimized through smart technology. Our platform bridges the gap between traditional farming knowledge and modern IoT capabilities.
          </p>
        </div>

        <div className="about-card">
          <h3><MdBiotech color="#7B1FA2" /> Technology Used</h3>
          <ul>
            <li>Real-time IoT Sensor Monitoring</li>
            <li>Cloud-based Data Analytics</li>
            <li>AI-powered Weather Forecasting</li>
            <li>Automated Fertigation Control</li>
            <li>Responsive Web Dashboard</li>
            <li>Firebase Real-time Database</li>
          </ul>
        </div>

        <div className="about-card">
          <h3><MdEco color="#2E7D32" /> Benefits for Farmers</h3>
          <ul>
            <li>Reduce water consumption by up to 40%</li>
            <li>Optimize fertilizer usage and reduce waste</li>
            <li>Real-time crop health monitoring</li>
            <li>Weather-informed irrigation scheduling</li>
            <li>Easy-to-use mobile-friendly dashboard</li>
            <li>Data-driven farming decisions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
