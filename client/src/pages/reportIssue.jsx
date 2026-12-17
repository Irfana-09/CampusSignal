
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function ReportIssue() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    severity: ''
  });

  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem('token');

      const response = await fetch(
        'http://localhost:5000/api/issues',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not report issue');
      }

      alert('Issue reported successfully!');
      navigate('/');

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Report an Issue</h1>
        <p>Help us improve your campus.</p>

        <label>Issue Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Example: Broken classroom fan"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the problem..."
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="Electrical">Electrical</option>
          <option value="Water">Water</option>
          <option value="Sanitation">Sanitation</option>
          <option value="Classroom">Classroom</option>
          <option value="Laboratory">Laboratory</option>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Network">Network</option>
          <option value="Safety">Safety</option>
        </select>

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Example: Block A, Room 101"
          required
        />

        <label>Severity</label>
        <select
          name="severity"
          value={formData.severity}
          onChange={handleChange}
          required
        >
          <option value="">Select severity</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Issue'}
        </button>

        <Link to="/">Back to Home</Link>
      </form>
    </div>
  );
}

export default ReportIssue;
