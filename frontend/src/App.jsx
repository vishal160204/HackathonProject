import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import './App.css';

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="app">
      {/* Animated Background Orbs */}
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Glassmorphism Header */}
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            ThinkAloud<span>.ai</span>
          </Link>

          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
          </nav>

          <div className="header-buttons">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline">Sign In</Link>
                <Link to="/signup" className="btn btn-primary">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            🚀 <span>AI-Powered</span> DSA Practice Platform
          </div>

          <h1>
            Master DSA with <br />
            <span className="gradient-text">AI That Thinks Aloud</span>
          </h1>

          <p>
            Practice Data Structures & Algorithms with an AI mentor that guides you
            through problems, explains concepts in real-time, and adapts to your learning pace.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary btn-large">
              Start Practicing Free →
            </Link>
            <button className="btn btn-outline btn-large">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="features-container">
          <div className="section-header">
            <h2>Why ThinkAloud.ai?</h2>
            <p>Experience a new way to master Data Structures & Algorithms</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3>AI Think-Aloud Mentor</h3>
              <p>Get real-time guidance as the AI explains its thought process,
                helping you understand not just what to do, but why.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Adaptive Learning</h3>
              <p>Our AI remembers your strengths and weaknesses,
                tailoring practice sessions to maximize your growth.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Instant Feedback</h3>
              <p>Submit your solutions and get immediate, detailed feedback
                on correctness, efficiency, and code quality.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Curated Problems</h3>
              <p>Hand-picked problems from easy to hard, organized by topics
                and patterns commonly asked in FAANG interviews.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Progress Tracking</h3>
              <p>Visualize your improvement over time with detailed analytics
                and insights about your learning journey.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔊</div>
              <h3>Voice Interaction</h3>
              <p>Talk to the AI like you would in a real interview.
                Practice explaining your approach out loud.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">ThinkAloud.ai</div>
          <p className="footer-tagline">
            Where AI thinks aloud, so you can think smarter.
          </p>

          <div className="footer-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>

          <p className="footer-copyright">
            © 2026 ThinkAloud.ai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Protected Route component
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div className="loading">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" />;

  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
