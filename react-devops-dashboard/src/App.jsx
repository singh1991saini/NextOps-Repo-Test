import React from "react";

function App() {
  const services = [
    { name: "Frontend", status: "Healthy", uptime: "99.9%" },
    { name: "Backend API", status: "Healthy", uptime: "99.8%" },
    { name: "Database", status: "Healthy", uptime: "99.9%" },
    { name: "Docker Service", status: "Warning", uptime: "98.5%" }
  ];

  const metrics = [
    { title: "CPU Usage", value: "42%", icon: "⚙️" },
    { title: "Memory Usage", value: "68%", icon: "💾" },
    { title: "Active Services", value: "12", icon: "🖥️" },
    { title: "Deployments", value: "28", icon: "🚀" }
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>DevOps<span>Hub</span></h2>
        <nav>
          <a className="active" href="#overview">Dashboard</a>
          <a href="#services">Services</a>
          <a href="#metrics">Monitoring</a>
          <a href="#deployments">Deployments</a>
        </nav>
        <div className="sidebar-footer">
          <span className="online-dot"></span>
          All systems operational
        </div>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>Infrastructure Dashboard</h1>
            <p>Monitor your DevOps infrastructure</p>
          </div>
          <div className="profile">Admin</div>
        </header>

        <section id="overview" className="welcome">
          <h2>Welcome to DevOps Hub 👋</h2>
          <p>Manage and monitor your infrastructure from one place.</p>
        </section>

        <section id="metrics" className="metrics">
          {metrics.map((item) => (
            <div className="metric-card" key={item.title}>
              <div className="metric-icon">{item.icon}</div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
              <small>Demo monitoring data</small>
            </div>
          ))}
        </section>

        <section id="services" className="services">
          <h2>Service Health</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Service Name</th>
                  <th>Status</th>
                  <th>Uptime</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.name}>
                    <td>{service.name}</td>
                    <td>
                      <span className={`status ${service.status.toLowerCase()}`}>
                        {service.status}
                      </span>
                    </td>
                    <td>{service.uptime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="deployments" className="deployment">
          <h2>Latest Deployment</h2>
          <div className="deployment-info">
            <div>
              <strong>React Application</strong>
              <p>Branch: main | Environment: Development</p>
            </div>
            <span className="status healthy">Successful</span>
          </div>
        </section>

        <footer>DevOps Hub © 2026 | Built with React</footer>
      </main>
    </div>
  );
}

export default App;