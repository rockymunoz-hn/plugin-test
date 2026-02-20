import { useState } from 'react'
import { Link } from 'react-router-dom'
import './CrmDashboard3.css'

interface Deal {
  id: number
  name: string
  company: string
  value: number
  stage: 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed'
  assignee: string
  avatar: string
  lastActivity: string
}

interface Activity {
  id: number
  type: 'call' | 'email' | 'meeting' | 'note'
  contact: string
  company: string
  description: string
  time: string
}

const deals: Deal[] = [
  { id: 1, name: 'Enterprise License', company: 'Acme Corp', value: 48000, stage: 'negotiation', assignee: 'Sarah Chen', avatar: 'SC', lastActivity: '2h ago' },
  { id: 2, name: 'Annual Subscription', company: 'Globex Inc', value: 24000, stage: 'proposal', assignee: 'Marcus Webb', avatar: 'MW', lastActivity: '4h ago' },
  { id: 3, name: 'Platform Migration', company: 'Initech', value: 120000, stage: 'qualified', assignee: 'Sarah Chen', avatar: 'SC', lastActivity: '1d ago' },
  { id: 4, name: 'Starter Plan', company: 'Umbrella LLC', value: 6000, stage: 'lead', assignee: 'Priya Patel', avatar: 'PP', lastActivity: '3h ago' },
  { id: 5, name: 'Custom Integration', company: 'Stark Industries', value: 85000, stage: 'proposal', assignee: 'Marcus Webb', avatar: 'MW', lastActivity: '5h ago' },
  { id: 6, name: 'Team Expansion', company: 'Wayne Enterprises', value: 36000, stage: 'closed', assignee: 'Priya Patel', avatar: 'PP', lastActivity: '1d ago' },
  { id: 7, name: 'Data Analytics Add-on', company: 'Cyberdyne Systems', value: 15000, stage: 'negotiation', assignee: 'Sarah Chen', avatar: 'SC', lastActivity: '6h ago' },
  { id: 8, name: 'Security Audit Package', company: 'Oscorp', value: 42000, stage: 'lead', assignee: 'Marcus Webb', avatar: 'MW', lastActivity: '2d ago' },
  { id: 9, name: 'API Gateway License', company: 'Massive Dynamic', value: 67000, stage: 'qualified', assignee: 'Priya Patel', avatar: 'PP', lastActivity: '8h ago' },
  { id: 10, name: 'Support Contract', company: 'Soylent Corp', value: 18000, stage: 'closed', assignee: 'Sarah Chen', avatar: 'SC', lastActivity: '3d ago' },
]

const activities: Activity[] = [
  { id: 1, type: 'call', contact: 'Janet Park', company: 'Acme Corp', description: 'Discussed pricing for enterprise tier. Budget approved internally.', time: '10:32 AM' },
  { id: 2, type: 'email', contact: 'Tom Liu', company: 'Globex Inc', description: 'Sent revised proposal with Q2 discount structure.', time: '9:45 AM' },
  { id: 3, type: 'meeting', contact: 'Rachel Adams', company: 'Initech', description: 'Kickoff call — migration timeline and resource allocation.', time: '9:00 AM' },
  { id: 4, type: 'note', contact: 'David Kim', company: 'Umbrella LLC', description: 'Prospect requested a product demo for next Tuesday.', time: 'Yesterday' },
  { id: 5, type: 'email', contact: 'Lisa Wang', company: 'Stark Industries', description: 'Follow-up on custom integration requirements and API access.', time: 'Yesterday' },
  { id: 6, type: 'call', contact: 'Mike Ross', company: 'Cyberdyne', description: 'Negotiated analytics pricing. Moving to contract review.', time: 'Yesterday' },
]

const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'closed'] as const

const stageLabels: Record<string, string> = {
  lead: 'Lead',
  qualified: 'Qualified',
  proposal: 'Proposal',
  negotiation: 'Negotiation',
  closed: 'Closed',
}

const activityTypeLabels: Record<string, string> = {
  call: 'Phone',
  email: 'Email',
  meeting: 'Meeting',
  note: 'Note',
}

function fmtShort(value: number) {
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`
  return `$${value}`
}

function fmtFull(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(value)
}

const navItems = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'contacts', label: 'Contacts' },
  { key: 'deals', label: 'Deals' },
  { key: 'tasks', label: 'Tasks' },
  { key: 'reports', label: 'Reports' },
]

export default function CrmDashboard3() {
  const [collapsed, setCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState('dashboard')

  const closedRevenue = deals.filter(d => d.stage === 'closed').reduce((s, d) => s + d.value, 0)
  const pipelineValue = deals.filter(d => d.stage !== 'closed').reduce((s, d) => s + d.value, 0)
  const openDeals = deals.filter(d => d.stage !== 'closed').length
  const winRate = Math.round((deals.filter(d => d.stage === 'closed').length / deals.length) * 100)

  return (
    <div className={`c3 ${collapsed ? 'c3--collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className="c3-side">
        <div className="c3-side__top">
          <Link to="/" className="c3-side__brand">
            {collapsed ? 'G' : 'Grove'}
          </Link>
          <button className="c3-side__collapse" onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d={collapsed ? "M6 3l5 5-5 5" : "M10 3L5 8l5 5"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <nav className="c3-side__nav">
          {navItems.map(item => (
            <button
              key={item.key}
              className={`c3-nav ${activeNav === item.key ? 'c3-nav--active' : ''}`}
              onClick={() => setActiveNav(item.key)}
            >
              {!collapsed && <span>{item.label}</span>}
              {collapsed && <span>{item.label[0]}</span>}
            </button>
          ))}
        </nav>

        <div className="c3-side__bottom">
          <div className="c3-side__user">
            <div className="c3-avatar c3-avatar--sm">SC</div>
            {!collapsed && (
              <div className="c3-side__user-info">
                <span className="c3-side__user-name">Sarah Chen</span>
                <span className="c3-side__user-role">Sales Manager</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="c3-main">
        <header className="c3-header">
          <div>
            <p className="c3-header__greeting">Good morning, Sarah</p>
            <p className="c3-header__date">Thursday, February 20</p>
          </div>
          <div className="c3-header__actions">
            <div className="c3-search">
              <svg className="c3-search__icon" width="15" height="15" viewBox="0 0 15 15" fill="none">
                <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <input className="c3-search__input" placeholder="Search deals, contacts..." />
            </div>
            <button className="c3-btn">New Deal</button>
          </div>
        </header>

        {/* Stats */}
        <section className="c3-stats">
          <article className="c3-stat">
            <div className="c3-stat__icon c3-stat__icon--revenue">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1v16M5 5c0-1.1 1.8-2 4-2s4 .9 4 2-1.8 2-4 2-4 .9-4 2 1.8 2 4 2 4-.9 4-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
            </div>
            <div className="c3-stat__content">
              <span className="c3-stat__label">Closed Revenue</span>
              <span className="c3-stat__value">{fmtFull(closedRevenue)}</span>
            </div>
            <span className="c3-stat__badge c3-stat__badge--up">+12%</span>
          </article>
          <article className="c3-stat">
            <div className="c3-stat__icon c3-stat__icon--pipeline">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 4h14M4 9h10M6 14h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
            </div>
            <div className="c3-stat__content">
              <span className="c3-stat__label">Pipeline</span>
              <span className="c3-stat__value">{fmtFull(pipelineValue)}</span>
            </div>
            <span className="c3-stat__badge c3-stat__badge--up">+8%</span>
          </article>
          <article className="c3-stat">
            <div className="c3-stat__icon c3-stat__icon--deals">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="3" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M6 3V1M12 3V1M2 7h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
            </div>
            <div className="c3-stat__content">
              <span className="c3-stat__label">Open Deals</span>
              <span className="c3-stat__value">{openDeals}</span>
            </div>
            <span className="c3-stat__badge c3-stat__badge--neutral">Flat</span>
          </article>
          <article className="c3-stat">
            <div className="c3-stat__icon c3-stat__icon--rate">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 13l4-4 3 3 7-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div className="c3-stat__content">
              <span className="c3-stat__label">Win Rate</span>
              <span className="c3-stat__value">{winRate}%</span>
            </div>
            <span className="c3-stat__badge c3-stat__badge--up">+3pt</span>
          </article>
        </section>

        {/* Pipeline */}
        <section className="c3-card c3-card--flush c3-pipeline-section">
          <div className="c3-card__head">
            <h2 className="c3-card__title">Pipeline</h2>
            <span className="c3-card__meta">{deals.length} deals total</span>
          </div>
          <div className="c3-pipeline">
            {stages.map(stage => {
              const stageDeals = deals.filter(d => d.stage === stage)
              const total = stageDeals.reduce((s, d) => s + d.value, 0)
              return (
                <div key={stage} className="c3-col">
                  <div className="c3-col__head">
                    <span className={`c3-dot c3-dot--${stage}`} />
                    <span className="c3-col__label">{stageLabels[stage]}</span>
                    <span className="c3-col__count">{stageDeals.length}</span>
                    <span className="c3-col__total">{fmtShort(total)}</span>
                  </div>
                  <div className="c3-col__cards">
                    {stageDeals.map(deal => (
                      <div key={deal.id} className="c3-deal">
                        <div className="c3-deal__row">
                          <span className="c3-deal__name">{deal.name}</span>
                          <span className="c3-deal__value">{fmtShort(deal.value)}</span>
                        </div>
                        <span className="c3-deal__company">{deal.company}</span>
                        <div className="c3-deal__footer">
                          <div className="c3-avatar c3-avatar--xs">{deal.avatar}</div>
                          <span className="c3-deal__time">{deal.lastActivity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom */}
        <div className="c3-split">
          {/* Activity */}
          <section className="c3-card">
            <div className="c3-card__head">
              <h2 className="c3-card__title">Recent Activity</h2>
              <button className="c3-text-btn">View all</button>
            </div>
            <div className="c3-activities">
              {activities.map(a => (
                <div key={a.id} className="c3-act">
                  <div className={`c3-act__badge c3-act__badge--${a.type}`}>
                    {activityTypeLabels[a.type]}
                  </div>
                  <div className="c3-act__body">
                    <div className="c3-act__who">
                      <span className="c3-act__name">{a.contact}</span>
                      <span className="c3-act__co">{a.company}</span>
                    </div>
                    <p className="c3-act__desc">{a.description}</p>
                  </div>
                  <span className="c3-act__time">{a.time}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Table */}
          <section className="c3-card c3-card--flush">
            <div className="c3-card__head">
              <h2 className="c3-card__title">Active Deals</h2>
              <button className="c3-text-btn">Export</button>
            </div>
            <div className="c3-tbl-wrap">
              <table className="c3-tbl">
                <thead>
                  <tr>
                    <th>Deal</th>
                    <th>Company</th>
                    <th>Value</th>
                    <th>Stage</th>
                    <th>Owner</th>
                    <th>Activity</th>
                  </tr>
                </thead>
                <tbody>
                  {deals.filter(d => d.stage !== 'closed').map(deal => (
                    <tr key={deal.id}>
                      <td className="c3-tbl__name">{deal.name}</td>
                      <td className="c3-tbl__secondary">{deal.company}</td>
                      <td className="c3-tbl__value">{fmtFull(deal.value)}</td>
                      <td><span className={`c3-pill c3-pill--${deal.stage}`}>{stageLabels[deal.stage]}</span></td>
                      <td>
                        <div className="c3-tbl__owner">
                          <div className="c3-avatar c3-avatar--xs">{deal.avatar}</div>
                          {deal.assignee}
                        </div>
                      </td>
                      <td className="c3-tbl__secondary">{deal.lastActivity}</td>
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
