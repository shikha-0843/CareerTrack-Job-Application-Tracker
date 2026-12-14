
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('jobApplications')
    return saved ? JSON.parse(saved) : []
  })

  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [date, setDate] = useState('')
  const [status, setStatus] = useState('Applied')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    localStorage.setItem('jobApplications', JSON.stringify(applications))
  }, [applications])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!company.trim() || !role.trim() || !date) {
      alert('Please fill all the fields.')
      return
    }

    const newApplication = {
      id: editId || Date.now(),
      company,
      role,
      date,
      status
    }

    if (editId) {
      setApplications(applications.map(app =>
        app.id === editId ? newApplication : app
      ))
      setEditId(null)
    } else {
      setApplications([...applications, newApplication])
    }

    setCompany('')
    setRole('')
    setDate('')
    setStatus('Applied')
  }

  const handleEdit = (app) => {
    setCompany(app.company)
    setRole(app.role)
    setDate(app.date)
    setStatus(app.status)
    setEditId(app.id)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      setApplications(applications.filter(app => app.id !== id))
    }
  }

  const counts = {
    Total: applications.length,
    Applied: applications.filter(app => app.status === 'Applied').length,
    Interview: applications.filter(app => app.status === 'Interview').length,
    Selected: applications.filter(app => app.status === 'Selected').length,
    Rejected: applications.filter(app => app.status === 'Rejected').length
  }

  const filteredApplications = applications.filter(app => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase())

    const matchesFilter = filter === 'All' || app.status === filter

    return matchesSearch && matchesFilter
  })

  return (
    <div className="app-container">
      <header className="header">
        <div>
          <h1>CareerTrack</h1>
          <p>Manage your job applications in one place.</p>
        </div>
        <span className="header-tag">Job Tracker</span>
      </header>

      <main>
        <section className="stats-grid">
          {Object.entries(counts).map(([label, value]) => (
            <div className="stat-card" key={label}>
              <p>{label} Applications</p>
              <h2>{value}</h2>
            </div>
          ))}
        </section>

        <section className="form-section">
          <h2>{editId ? 'Edit Application' : 'Add New Application'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  placeholder="e.g. HCLTech"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Job Role</label>
                <input
                  type="text"
                  placeholder="e.g. Software Developer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Application Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Application Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>
              </div>
            </div>

            <button type="submit" className="submit-btn">
              {editId ? 'Update Application' : 'Add Application'}
            </button>
          </form>
        </section>

        <section className="list-section">
          <div className="list-heading">
            <h2>My Applications</h2>
            <span>{filteredApplications.length} Records</span>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All</option>
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="empty-state">
              <h3>No applications found</h3>
              <p>Add your first job application using the form above.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map(app => (
                    <tr key={app.id}>
                      <td>{app.company}</td>
                      <td>{app.role}</td>
                      <td>{app.date}</td>
                      <td>
                        <span className={`status ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="actions">
                        <button onClick={() => handleEdit(app)}>Edit</button>
                        <button onClick={() => handleDelete(app.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer>CareerTrack · Stay organized, keep moving forward.</footer>
    </div>
  )
}

export default App
