import { Link } from 'react-router-dom';
import { MdWaterDrop, MdAnalytics, MdCloud, MdMonitorHeart, MdArrowForward, MdStar } from 'react-icons/md';
import { GiPlantSeed, GiFarmTractor, GiWateringCan } from 'react-icons/gi';

export default function Home() {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="landing-nav-brand">
          <GiPlantSeed size={28} color="#2E7D32" />
          FertiGate
        </div>
        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#benefits">Benefits</a>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <MdStar /> Smart Agriculture Platform
          </div>
          <h1>
            Grow Smarter with <span>FertiGate</span>
          </h1>
          <p>
            Monitor your irrigation systems, optimize fertilizer mixing, track weather conditions, and boost your crop yield — all from one intelligent platform.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started Free <MdArrowForward />
            </Link>
            <Link to="/about" className="btn btn-outline btn-lg">
              Learn More
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-illustration">
            <div className="hero-stat-card">
              <div className="stat-icon">💧</div>
              <div className="stat-value">40%</div>
              <div className="stat-label">Water Saved</div>
            </div>
            <div className="hero-stat-card">
              <div className="stat-icon">🌱</div>
              <div className="stat-value">2.5x</div>
              <div className="stat-label">Yield Increase</div>
            </div>
            <div className="hero-stat-card">
              <div className="stat-icon">⚗️</div>
              <div className="stat-value">98%</div>
              <div className="stat-label">pH Accuracy</div>
            </div>
            <div className="hero-stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-value">24/7</div>
              <div className="stat-label">Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="section-header">
          <h2>Smart Farming Features</h2>
          <p>Everything you need to manage your farm efficiently and sustainably</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon" style={{ background: '#E3F2FD', color: '#1976D2' }}>
              <MdWaterDrop />
            </div>
            <h3>Smart Irrigation</h3>
            <p>Intelligent water management with automated scheduling and real-time monitoring of water levels across all zones.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{ background: '#E8F5E9', color: '#2E7D32' }}>
              <MdMonitorHeart />
            </div>
            <h3>Fertigation Monitoring</h3>
            <p>Track pH levels, EC values, and nutrient mixing in real-time. Automate your fertigation process with precision.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{ background: '#FFF3E0', color: '#E65100' }}>
              <MdCloud />
            </div>
            <h3>Weather Insights</h3>
            <p>Real-time weather data with 7-day forecasts and smart alerts to protect your crops from adverse conditions.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon" style={{ background: '#F3E5F5', color: '#7B1FA2' }}>
              <MdAnalytics />
            </div>
            <h3>Analytics Dashboard</h3>
            <p>Comprehensive charts and reports on nutrient usage, water consumption, and system performance over time.</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits-section" id="benefits">
        <div className="section-header">
          <h2>Why Choose FertiGate?</h2>
          <p>Proven benefits that transform your farming operations</p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-number">1</div>
            <div>
              <h3>Increase Crop Yield</h3>
              <p>Precise nutrient delivery and optimal irrigation scheduling leads to up to 2.5x improvement in crop productivity.</p>
            </div>
          </div>
          <div className="benefit-card">
            <div className="benefit-number">2</div>
            <div>
              <h3>Save Water Resources</h3>
              <p>Smart monitoring and zone-based irrigation reduces water usage by up to 40% compared to traditional methods.</p>
            </div>
          </div>
          <div className="benefit-card">
            <div className="benefit-number">3</div>
            <div>
              <h3>Optimize Fertilizer Use</h3>
              <p>Automated mixing and pH monitoring ensures every drop of fertilizer is used effectively, reducing waste and costs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Start Smart Farming Today</h2>
        <p>Join thousands of farmers who have transformed their operations with FertiGate's intelligent platform.</p>
        <Link to="/register" className="btn btn-lg">
          Get Started Free <MdArrowForward />
        </Link>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>&copy; 2026 FertiGate — Smart Fertigation Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
