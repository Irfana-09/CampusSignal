
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './myIssues.css';
function MyIssues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchIssues() {
      try {
        const token = localStorage.getItem('token');

        const response = await fetch('http://localhost:5000/api/issues', {
          headers: { Authorization: `Bearer ${token}` }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Could not load issues');
        }

        setIssues(data.issues || []);
      } catch (error) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchIssues();
  }, []);

  const resolved = issues.filter(issue => issue.status === 'Resolved').length;
  const pending = issues.filter(issue =>
    ['Pending', 'Assigned'].includes(issue.status)
  ).length;
  const progress = issues.filter(issue => issue.status === 'In Progress').length;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="section-label">CAMPUSSIGNAL DASHBOARD</p>
          <h1>My Issues</h1>
          <p>Track your campus reports and their progress.</p>
        </div>
        <Link to="/report" className="report-btn">+ Report Issue</Link>
      </header>

      <div className="dashboard-stats">
        <div className="dashboard-stat total">
          <span>Total Reports</span>
          <h2>{issues.length}</h2>
        </div>
        <div className="dashboard-stat waiting">
          <span>Pending / Assigned</span>
          <h2>{pending}</h2>
        </div>
        <div className="dashboard-stat working">
          <span>In Progress</span>
          <h2>{progress}</h2>
        </div>
        <div className="dashboard-stat completed">
          <span>Resolved</span>
          <h2>{resolved}</h2>
        </div>
      </div>

      <section className="issues-section">
        <h2>Your Reported Issues</h2>

        {loading ? (
          <p>Loading issues...</p>
        ) : issues.length === 0 ? (
          <div className="empty-state">
            <h3>No issues reported yet!</h3>
            <p>Report your first campus problem to get started.</p>
            <Link to="/report" className="report-btn">Report an Issue</Link>
          </div>
        ) : (
          <div className="issues-grid">
            {issues.map(issue => (
              <div className="issue-card" key={issue._id}>
                <div className="issue-card-top">
                  <span className="issue-category">{issue.category}</span>
                  <span className={`status status-${issue.status.toLowerCase().replaceAll(' ', '-')}`}>
                    {issue.status}
                  </span>
                </div>

                <h3>{issue.title}</h3>
                <p>{issue.description}</p>
                <div className="issue-meta">
                  <span>📍 {issue.location}</span>
                  <span>⚡ {issue.severity}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default MyIssues;
