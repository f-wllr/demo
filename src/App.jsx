import './App.css'

const deployTime = new Date().toLocaleString(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function StatusBadge({ label, value, ok = true }) {
  return (
    <div className="status-card">
      <span className="status-label">{label}</span>
      <span className={`status-value ${ok ? 'ok' : 'warn'}`}>{value}</span>
    </div>
  )
}

function App() {
  return (
    <div className="page">
      <header className="hero-header">
        <div className="badge">✅ Deployment successful</div>
        <h1>Dokploy Demo App</h1>
        <p className="subtitle">
          This frontend was deployed via{' '}
          <a href="https://dokploy.com" target="_blank" rel="noreferrer">
            Dokploy
          </a>
          . If you can see this page, your instance is up and running.
        </p>
      </header>

      <section className="status-grid">
        <StatusBadge label="Status" value="Running" ok={true} />
        <StatusBadge label="Framework" value="React + Vite" ok={true} />
        <StatusBadge label="Server" value="nginx" ok={true} />
        <StatusBadge label="Port" value="80" ok={true} />
        <StatusBadge label="Build time" value={deployTime} ok={true} />
      </section>

      <section className="info-section">
        <h2>What is this?</h2>
        <p>
          This is a minimal demo application used to validate that a{' '}
          <strong>Dokploy</strong> instance can build Docker images and serve web
          traffic correctly. No backend, no database — just a static React app
          served by nginx.
        </p>
      </section>

      <section className="info-section checklist">
        <h2>Deployment checklist</h2>
        <ul>
          <li>✅ Docker image built successfully</li>
          <li>✅ Container started and healthy</li>
          <li>✅ HTTP traffic routed to port 80</li>
          <li>✅ Static assets served by nginx</li>
        </ul>
      </section>

      <footer>
        <a href="https://dokploy.com" target="_blank" rel="noreferrer">
          dokploy.com
        </a>{' '}
        ·{' '}
        <a
          href="https://github.com/Dokploy/dokploy"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </footer>
    </div>
  )
}

export default App
