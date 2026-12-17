
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './adminDashboard.css';

function AdminDashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  async function fetchIssues() {
    try {
      const response = await fetch('http://localhost:5000/api/issues', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setIssues(data.issues || []);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchIssues();
  }, []);

  async function updateStatus(id, status) {
    try {
      const response = await fetch(`http://localhost:5000/api/issues/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setIssues(previous =>
        previous.map(issue =>
          issue._id === id ? data.issue : issue
        )
      );
    } catch (error) {
      alert(error.message);
    }
  }

  const resolved = issues.filter(i => i.status === 'Resolved').length;
  const pending = issues.filter(i => i.status === 'Pending').length;

  return (
    <div className="admin-page">
      <header className="admin-header">
        <Link to="/" className="admin-logo">Campus<span>Signal</span></Link>
        <Link to="/" className="admin-home">Home</Link>
      </header>

      <main className="admin-content">
        <p className="admin-label">ADMINISTRATION</p>
        <h1>Issue Management</h1>
        <p className="admin-subtitle">Monitor and manage campus complaints.</p>

        <div className="admin-stats">
          <div><span>Total Issues</span><h2>{issues.length}</h2></div>
          <div><span>Pending</span><h2>{pending}</h2></div>
          <div><span>Resolved</span><h2>{resolved}</h2></div>
        </div>

        <section className="admin-list">
          <h2>All Reported Issues</h2>

          {loading ? (
            <p>Loading issues...</p>
          ) : issues.length === 0 ? (
            <p>No issues reported yet.</p>
          ) : (
            issues.map(issue => (
              <div className="admin-issue" key={issue._id}>
                <div className="admin-issue-info">
                  <h3>{issue.title}</h3>
                  <p>{issue.category} · {issue.location}</p>
                  <p>{issue.description}</p>
                  <span>Severity: {issue.severity}</span>
                </div>

                <select
                  value={issue.status}
                  onChange={e => updateStatus(issue._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Reopened">Reopened</option>
                </select>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
