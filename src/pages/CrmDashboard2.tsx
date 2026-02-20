import { useState } from 'react'
import { Link } from 'react-router-dom'
import './CrmDashboard2.css'

interface Deal {
  id: number
  name: string
  company: string
  value: number
  stage: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed'
  assignee: string
  probability: number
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
  { id: 1, name: 'Enterprise License', company: 'Acme Corp', value: 48000, stage: 'negotiation', assignee: 'Sarah Chen', probability: 75, lastActivity: '2h ago' },
  { id: 2, name: 'Annual Subscription', company: 'Globex Inc', value: 24000, stage: 'proposal', assignee: 'Marcus Webb', probability: 50, lastActivity: '4h ago' },
  { id: 3, name: 'Platform Migration', company: 'Initech', value: 120000, stage: 'qualified', assignee: 'Sarah Chen', probability: 30, lastActivity: '1d ago' },
  { id: 4, name: 'Starter Plan', company: 'Umbrella LLC', value: 6000, stage: 'lead', assignee: 'Priya Patel', probability: 10, lastActivity: '3h ago' },
  { id: 5, name: 'Custom Integration', company: 'Stark Industries', value: 85000, stage: 'proposal', assignee: 'Marcus Webb', probability: 55, lastActivity: '5h ago' },
  { id: 6, name: 'Team Expansion', company: 'Wayne Enterprises', value: 36000, stage: 'closed', assignee: 'Priya Patel', probability: 100, lastActivity: '1d ago' },
  { id: 7, name: 'Data Analytics Add-on', company: 'Cyberdyne Systems', value: 15000, stage: 'negotiation', assignee: 'Sarah Chen', probability: 80, lastActivity: '6h ago' },
  { id: 8, name: 'Security Audit Package', company: 'Oscorp', value: 42000, stage: 'lead', assignee: 'Marcus Webb', probability: 15, lastActivity: '2d ago' },
  { id: 9, name: 'API Gateway License', company: 'Massive Dynamic', value: 67000, stage: 'qualified', assignee: 'Priya Patel', probability: 35, lastActivity: '8h ago' },
  { id: 10, name: 'Support Contract', company: 'Soylent Corp', value: 18000, stage: 'closed', assignee: 'Sarah Chen', probability: 100, lastActivity: '3d ago' },
]

const activities: Activity[] = [
  { id: 1, type: 'call', contact: 'Janet Park — Acme Corp', description: 'Pricing negotiation for enterprise tier. Budget approved internally.', time: '10:32' },
  { id: 2, type: 'email', contact: 'Tom Liu — Globex Inc', description: 'Sent revised proposal with Q2 discount structure attached.', time: '09:45' },
  { id: 3, type: 'meeting', contact: 'Rachel Adams — Initech', description: 'Kickoff alignment on migration timeline and resource allocation.', time: '09:00' },
  { id: 4, type: 'note', contact: 'David Kim — Umbrella LLC', description: 'Prospect requested product demo. Scheduled for next Tuesday.', time: 'YST' },
  { id: 5, type: 'email', contact: 'Lisa Wang — Stark Industries', description: 'Follow-up on custom integration requirements and API access.', time: 'YST' },
  { id: 6, type: 'call', contact: 'Mike Ross — Cyberdyne', description: 'Negotiated analytics add-on. Moving to final contract review.', time: 'YST' },
]

const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'closed'] as const

const stageConfig: Record<string, { label: string; marker: string }> = {
  lead: { label: 'LEAD', marker: '○' },
  qualified: { label: 'QUALIFIED', marker: '◐' },
  proposal: { label: 'PROPOSAL', marker: '◑' },
  negotiation: { label: 'NEGOTIATION', marker: '◕' },
  closed: { label: 'CLOSED', marker: '●' },
}

const activityMarkers: Record<string, string> = {
  call: '↗',
  email: '→',
  meeting: '◇',
  note: '∎',
}

function fmt(value: number) {
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`
  return `$${value}`
}

function fmtFull(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(value)
}

const navItems = [
  { key: 'dashboard', label: 'DASHBOARD', shortcut: 'D' },
  { key: 'contacts', label: 'CONTACTS', shortcut: 'C' },
  { key: 'deals', label: 'DEALS', shortcut: 'X' },
  { key: 'tasks', label: 'TASKS', shortcut: 'T' },
  { key: 'reports', label: 'REPORTS', shortcut: 'R' },
  { key: 'settings', label: 'SETTINGS', shortcut: 'S' },
]

export default function CrmDashboard2() {
  const [collapsed, setCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('dashboard')

  const closedRevenue = deals.filter(d => d.stage === 'closed').reduce((s, d) => s + d.value, 0)
  const pipelineValue = deals.filter(d => d.stage !== 'closed').reduce((s, d) => s + d.value, 0)
  const openDeals = deals.filter(d => d.stage !== 'closed').length
  const winRate = Math.round((deals.filter(d => d.stage === 'closed').length / deals.length) * 100)

  return (
    <div className={`crm2 ${collapsed ? 'crm2--collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className="crm2-sidebar">
        <div className="crm2-sidebar__head">
          <Link to="/" className="crm2-sidebar__brand">
            {collapsed ? '‹' : '‹ NEXUS'}
          </Link>
          <button className="crm2-sidebar__toggle" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? '▸' : '◂'}
          </button>
        </div>

        <nav className="crm2-sidebar__nav">
          {navItems.map(item => (
            <button
              key={item.key}
              className={`crm2-nav-item ${activeNav === item.key ? 'crm2-nav-item--active' : ''}`}
              onClick={() => setActiveNav(item.key)}
            >
              <span className="crm2-nav-item__shortcut">{item.shortcut}</span>
              {!collapsed && <span className="crm2-nav-item__label">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="crm2-sidebar__foot">
          <div className="crm2-user">
            <div className="crm2-user__avatar">SC</div>
            {!collapsed && (
              <div className="crm2-user__meta">
                <span className="crm2-user__name">S. CHEN</span>
                <span className="crm2-user__role">SALES LEAD</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="crm2-main">
        {/* Header */}
        <header className="crm2-header">
          <div className="crm2-header__left">
            <h1 className="crm2-header__title">Dashboard</h1>
            <span className="crm2-header__date">2026 / 02 / 20 — THU</span>
          </div>
          <div className="crm2-header__right">
            <div className="crm2-search">
              <span className="crm2-search__icon">/</span>
              <input className="crm2-search__input" placeholder="Search..." />
            </div>
            <button className="crm2-btn-new">+ NEW DEAL</button>
          </div>
        </header>

        {/* Stat Strip */}
        <section className="crm2-stats">
          <div className="crm2-stat">
            <span className="crm2-stat__label">CLOSED</span>
            <span className="crm2-stat__value">{fmtFull(closedRevenue)}</span>
            <span className="crm2-stat__delta crm2-stat__delta--up">↑ 12%</span>
          </div>
          <div className="crm2-stat-divider" />
          <div className="crm2-stat">
            <span className="crm2-stat__label">PIPELINE</span>
            <span className="crm2-stat__value">{fmtFull(pipelineValue)}</span>
            <span className="crm2-stat__delta crm2-stat__delta--up">↑ 8%</span>
          </div>
          <div className="crm2-stat-divider" />
          <div className="crm2-stat">
            <span className="crm2-stat__label">OPEN DEALS</span>
            <span className="crm2-stat__value">{openDeals}</span>
            <span className="crm2-stat__delta crm2-stat__delta--neutral">— flat</span>
          </div>
          <div className="crm2-stat-divider" />
          <div className="crm2-stat">
            <span className="crm2-stat__label">WIN RATE</span>
            <span className="crm2-stat__value">{winRate}%</span>
            <span className="crm2-stat__delta crm2-stat__delta--up">↑ 3pt</span>
          </div>
        </section>

        {/* Pipeline */}
        <section className="crm2-section">
          <div className="crm2-section__head">
            <h2 className="crm2-section__title">Pipeline</h2>
            <span className="crm2-section__count">{deals.length} deals</span>
          </div>
          <div className="crm2-pipeline">
            {stages.map(stage => {
              const stageDeals = deals.filter(d => d.stage === stage)
              const stageTotal = stageDeals.reduce((s, d) => s + d.value, 0)
              return (
                <div key={stage} className="crm2-pipeline__col">
                  <div className="crm2-pipeline__col-head">
                    <span className="crm2-pipeline__marker">{stageConfig[stage].marker}</span>
                    <span className="crm2-pipeline__stage-label">{stageConfig[stage].label}</span>
                    <span className="crm2-pipeline__stage-total">{fmt(stageTotal)}</span>
                  </div>
                  <div className="crm2-pipeline__cards">
                    {stageDeals.map(deal => (
                      <div key={deal.id} className="crm2-deal">
                        <div className="crm2-deal__top">
                          <span className="crm2-deal__name">{deal.name}</span>
                          <span className="crm2-deal__value">{fmt(deal.value)}</span>
                        </div>
                        <span className="crm2-deal__company">{deal.company}</span>
                        <div className="crm2-deal__bottom">
                          <div className="crm2-deal__prob-bar">
                            <div className="crm2-deal__prob-fill" style={{ width: `${deal.probability}%` }} />
                          </div>
                          <span className="crm2-deal__time">{deal.lastActivity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom Grid: Activity + Table */}
        <div className="crm2-bottom-grid">
          {/* Activity Feed */}
          <section className="crm2-section">
            <div className="crm2-section__head">
              <h2 className="crm2-section__title">Activity</h2>
              <button className="crm2-link-btn">VIEW ALL →</button>
            </div>
            <div className="crm2-activity-list">
              {activities.map(a => (
                <div key={a.id} className="crm2-activity">
                  <span className={`crm2-activity__marker crm2-activity__marker--${a.type}`}>
                    {activityMarkers[a.type]}
                  </span>
                  <div className="crm2-activity__body">
                    <span className="crm2-activity__contact">{a.contact}</span>
                    <span className="crm2-activity__desc">{a.description}</span>
                  </div>
                  <span className="crm2-activity__time">{a.time}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Deals Table */}
          <section className="crm2-section">
            <div className="crm2-section__head">
              <h2 className="crm2-section__title">Active Deals</h2>
              <button className="crm2-link-btn">EXPORT →</button>
            </div>
            <div className="crm2-table-wrap">
              <table className="crm2-table">
                <thead>
                  <tr>
                    <th>DEAL</th>
                    <th>COMPANY</th>
                    <th className="crm2-table__right">VALUE</th>
                    <th>STAGE</th>
                    <th>OWNER</th>
                    <th className="crm2-table__right">PROB</th>
                  </tr>
                </thead>
                <tbody>
                  {deals.filter(d => d.stage !== 'closed').map(deal => (
                    <tr key={deal.id}>
                      <td className="crm2-table__deal-name">{deal.name}</td>
                      <td className="crm2-table__company">{deal.company}</td>
                      <td className="crm2-table__right crm2-table__value">{fmtFull(deal.value)}</td>
                      <td>
                        <span className={`crm2-stage-tag crm2-stage-tag--${deal.stage}`}>
                          {stageConfig[deal.stage].marker} {stageConfig[deal.stage].label}
                        </span>
                      </td>
                      <td>{deal.assignee}</td>
                      <td className="crm2-table__right crm2-table__prob">{deal.probability}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
