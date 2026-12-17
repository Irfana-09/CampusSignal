
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/register';
import ReportIssue from './pages/reportIssue';
import MyIssues from './pages/myIssues';
import './App.css';
import AdminDashboard from './pages/adminDashboard';

function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          Campus<span>Signal</span>
        </div>

        <nav>
          <Link to="/">Home</Link>
          <a href="#issues">Issues</a>
          <Link to="/my-issues">My Issues</Link>
        </nav>
        {user?.role === 'admin' && (
  <Link to="/admin">Admin Dashboard</Link>
)}
        {token && <span className="welcome-user">Hi, {user?.name}</span>}
        {token ? (
          <button className="login-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="login-btn">
            Login
          </Link>
        )}
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="tagline">A BETTER CAMPUS STARTS HERE</p>

            <h1>
              Your Campus.
              <br />
              Your Voice.
              <br />
              <span>Real Solutions.</span>
            </h1>

            <p className="hero-description">
              Report campus infrastructure problems, track their
              progress, and help make your campus a better place.
            </p>

            <Link to={token ? "/report" : "/login"} className="report-btn">
              Report an Issue →
            </Link>
          </div>

          <div className="hero-card">
            <h3>Campus at a glance</h3>
            <div className="stats">
              <div><h2>120</h2><p>Reported</p></div>
              <div><h2>85</h2><p>Resolved</p></div>
              <div><h2>35</h2><p>Pending</p></div>
            </div>
          </div>
        </section>

        <section className="categories" id="issues">
          <p className="section-label">CAMPUS INFRASTRUCTURE</p>
          <h2>What needs attention?</h2>

          <div className="category-grid">
            <div className="category-card">⚡ Electrical</div>
            <div className="category-card">💧 Water</div>
            <div className="category-card">🧹 Sanitation</div>
            <div className="category-card">🏫 Classroom</div>
            <div className="category-card">🔬 Laboratory</div>
            <div className="category-card">📶 Network</div>
          </div>
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/report" element={<ReportIssue />} />
        <Route path="/my-issues" element={<MyIssues />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
