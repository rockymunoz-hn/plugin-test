import { useState } from 'react'
import { Link } from 'react-router-dom'
import './CrmDashboard.css'

interface Deal {
  id: number
  name: string
  company: string
  value: number
  stage: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed'
  assignee: string
  lastActivity: string
}

interface Activity {
  id: number
  type: 'call' | 'email' | 'meeting' | 'note'
  contact: string
  description: string
  time: string
}

const deals: Deal[] = [
  { id: 1, name: 'Enterprise License', company: 'Acme Corp', value: 48000, stage: 'negotiation', assignee: 'Sarah Chen', lastActivity: '2h ago' },
  { id: 2, name: 'Annual Subscription', company: 'Globex Inc', value: 24000, stage: 'proposal', assignee: 'Marcus Webb', lastActivity: '4h ago' },
  { id: 3, name: 'Platform Migration', company: 'Initech', value: 120000, stage: 'qualified', assignee: 'Sarah Chen', lastActivity: '1d ago' },
  { id: 4, name: 'Starter Plan', company: 'Umbrella LLC', value: 6000, stage: 'lead', assignee: 'Priya Patel', lastActivity: '3h ago' },
  { id: 5, name: 'Custom Integration', company: 'Stark Industries', value: 85000, stage: 'proposal', assignee: 'Marcus Webb', lastActivity: '5h ago' },
  { id: 6, name: 'Team Expansion', company: 'Wayne Enterprises', value: 36000, stage: 'closed', assignee: 'Priya Patel', lastActivity: '1d ago' },
  { id: 7, name: 'Data Analytics Add-on', company: 'Cyberdyne Systems', value: 15000, stage: 'negotiation', assignee: 'Sarah Chen', lastActivity: '6h ago' },
  { id: 8, name: 'Security Audit Package', company: 'Oscorp', value: 42000, stage: 'lead', assignee: 'Marcus Webb', lastActivity: '2d ago' },
]

const activities: Activity[] = [
  { id: 1, type: 'call', contact: 'Janet Park (Acme Corp)', description: 'Discussed pricing for enterprise tier', time: '10:32 AM' },
  { id: 2, type: 'email', contact: 'Tom Liu (Globex Inc)', description: 'Sent revised proposal with Q2 discount', time: '9:45 AM' },
  { id: 3, type: 'meeting', contact: 'Rachel Adams (Initech)', description: 'Kickoff call for migration timeline', time: '9:00 AM' },
  { id: 4, type: 'note', contact: 'David Kim (Umbrella LLC)', description: 'Prospect requested a demo next week', time: 'Yesterday' },
  { id: 5, type: 'email', contact: 'Lisa Wang (Stark Industries)', description: 'Follow-up on integration requirements', time: 'Yesterday' },
  { id: 6, type: 'call', contact: 'Mike Ross (Cyberdyne)', description: 'Negotiated analytics add-on pricing', time: 'Yesterday' },
]

const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'closed'] as const

const stageLabels: Record<string, string> = {
  lead: 'Lead',
  qualified: 'Qualified',
  proposal: 'Proposal',
  negotiation: 'Negotiation',
  closed: 'Closed Won',
}

const activityIcons: Record<string, string> = {
  call: '📞',
  email: '✉️',
  meeting: '📅',
  note: '📝',
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(value)
}

function getStageBadgeClass(stage: string) {
  return `badge badge-${stage}`
}

export default function CrmDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('dashboard')

  const totalRevenue = deals.filter(d => d.stage === 'closed').reduce((sum, d) => sum + d.value, 0)
  const pipelineValue = deals.filter(d => d.stage !== 'closed').reduce((sum, d) => sum + d.value, 0)
  const openDeals = deals.filter(d => d.stage !== 'closed').length
  const conversionRate = Math.round((deals.filter(d => d.stage === 'closed').length / deals.length) * 100)

  return (
    <div className={`crm-layout ${sidebarCollapsed ? 'collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className="crm-sidebar">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            {!sidebarCollapsed && <span className="logo-text">← PulseCRM</span>}
            {sidebarCollapsed && <span className="logo-text">←</span>}
          </Link>
          <button className="collapse-btn" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>
        <nav className="sidebar-nav">
          {[
            { key: 'dashboard', icon: '▦', label: 'Dashboard' },
            { key: 'contacts', icon: '👤', label: 'Contacts' },
            { key: 'deals', icon: '💼', label: 'Deals' },
            { key: 'tasks', icon: '✓', label: 'Tasks' },
            { key: 'reports', icon: '📊', label: 'Reports' },
            { key: 'settings', icon: '⚙', label: 'Settings' },
          ].map(item => (
            <button
              key={item.key}
              className={`nav-item ${activeNav === item.key ? 'active' : ''}`}
              onClick={() => setActiveNav(item.key)}
            >
              <span className="nav-icon">{item.icon}</span>
              {!sidebarCollapsed && <span className="nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-user">
          <div className="user-avatar">SC</div>
          {!sidebarCollapsed && (
            <div className="user-info">
              <span className="user-name">Sarah Chen</span>
              <span className="user-role">Sales Manager</span>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="crm-main">
        {/* Top bar */}
        <header className="crm-topbar">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Thursday, Feb 20, 2026</p>
          </div>
          <div className="topbar-actions">
            <input className="search-input" type="text" placeholder="Search contacts, deals..." />
            <button className="btn btn-primary">+ New Deal</button>
          </div>
        </header>

        {/* Stat Cards */}
        <section className="stat-cards">
          <div className="stat-card">
            <span className="stat-label">Closed Revenue</span>
            <span className="stat-value">{formatCurrency(totalRevenue)}</span>
            <span className="stat-change positive">+12% vs last month</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Pipeline Value</span>
            <span className="stat-value">{formatCurrency(pipelineValue)}</span>
            <span className="stat-change positive">+8% vs last month</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Open Deals</span>
            <span className="stat-value">{openDeals}</span>
            <span className="stat-change neutral">same as last month</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Win Rate</span>
            <span className="stat-value">{conversionRate}%</span>
            <span className="stat-change positive">+3% vs last month</span>
          </div>
        </section>

        <div className="crm-grid">
          {/* Pipeline */}
          <section className="card pipeline-card">
            <div className="card-header">
              <h2>Pipeline</h2>
              <span className="card-subtitle">{deals.length} deals</span>
            </div>
            <div className="pipeline-stages">
              {stages.map(stage => {
                const stageDeals = deals.filter(d => d.stage === stage)
                const stageTotal = stageDeals.reduce((sum, d) => sum + d.value, 0)
                return (
                  <div key={stage} className="pipeline-column">
                    <div className="pipeline-column-header">
                      <span className={getStageBadgeClass(stage)}>{stageLabels[stage]}</span>
                      <span className="pipeline-column-total">{formatCurrency(stageTotal)}</span>
                    </div>
                    {stageDeals.map(deal => (
                      <div key={deal.id} className="deal-card">
                        <div className="deal-name">{deal.name}</div>
                        <div className="deal-company">{deal.company}</div>
                        <div className="deal-meta">
                          <span className="deal-value">{formatCurrency(deal.value)}</span>
                          <span className="deal-time">{deal.lastActivity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="card activity-card">
            <div className="card-header">
              <h2>Recent Activity</h2>
              <button className="btn btn-ghost">View All</button>
            </div>
            <ul className="activity-list">
              {activities.map(a => (
                <li key={a.id} className="activity-item">
                  <span className="activity-icon">{activityIcons[a.type]}</span>
                  <div className="activity-content">
                    <span className="activity-contact">{a.contact}</span>
                    <span className="activity-desc">{a.description}</span>
                  </div>
                  <span className="activity-time">{a.time}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Top Deals Table */}
          <section className="card deals-table-card">
            <div className="card-header">
              <h2>Active Deals</h2>
              <button className="btn btn-ghost">Export</button>
            </div>
            <table className="deals-table">
              <thead>
                <tr>
                  <th>Deal</th>
                  <th>Company</th>
                  <th>Value</th>
                  <th>Stage</th>
                  <th>Owner</th>
                  <th>Last Activity</th>
                </tr>
              </thead>
              <tbody>
                {deals.filter(d => d.stage !== 'closed').map(deal => (
                  <tr key={deal.id}>
                    <td className="deal-name-cell">{deal.name}</td>
                    <td>{deal.company}</td>
                    <td className="deal-value-cell">{formatCurrency(deal.value)}</td>
                    <td><span className={getStageBadgeClass(deal.stage)}>{stageLabels[deal.stage]}</span></td>
                    <td>{deal.assignee}</td>
                    <td className="muted">{deal.lastActivity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </main>
    </div>
  )
}
