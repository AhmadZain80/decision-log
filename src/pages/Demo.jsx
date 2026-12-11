import { useState } from 'react'
import { Link } from 'react-router-dom'

const sampleDecisions = [
    {
        id: 1,
        title: 'Migrate to PostgreSQL',
        reason:
            "MySQL couldn't handle our JSON query patterns efficiently. Postgres has native JSONB support and better indexing for our use case.",
        date: '2024-11-15',
        status: 'active',
    },
    {
        id: 2,
        title: 'Adopt two-week sprint cycles',
        reason:
            'Monthly cycles were too long — feedback loops suffered and priorities shifted mid-sprint. Two weeks keeps us responsive without constant context-switching.',
        date: '2024-10-28',
        status: 'active',
    },
    {
        id: 3,
        title: 'Sunset the v1 API',
        reason:
            'Only 3% of traffic still hit v1, and maintaining two versions doubled our integration testing burden. Remaining clients were migrated in Q3.',
        date: '2024-09-10',
        status: 'superseded',
    },
]

function Demo() {
    const [decisions, setDecisions] = useState(sampleDecisions)
    const [showForm, setShowForm] = useState(false)
    const [filter, setFilter] = useState('all')
    const [title, setTitle] = useState('')
    const [reason, setReason] = useState('')
    const [date, setDate] = useState(() => new Date().toISOString().split('T')[0])

    function handleSubmit(e) {
        e.preventDefault()
        if (!title.trim() || !reason.trim()) return

        const entry = {
            id: Date.now(),
            title: title.trim(),
            reason: reason.trim(),
            date,
            status: 'active',
        }

        setDecisions([entry, ...decisions])
        setTitle('')
        setReason('')
        setDate(new Date().toISOString().split('T')[0])
        setShowForm(false)
    }

    function toggleStatus(id) {
        setDecisions(
            decisions.map((d) =>
                d.id === id
                    ? { ...d, status: d.status === 'active' ? 'superseded' : 'active' }
                    : d
            )
        )
    }

    function removeDecision(id) {
        setDecisions(decisions.filter((d) => d.id !== id))
    }

    const filtered =
        filter === 'all' ? decisions : decisions.filter((d) => d.status === filter)

    const activeCount = decisions.filter((d) => d.status === 'active').length
    const supersededCount = decisions.filter(
        (d) => d.status === 'superseded'
    ).length

    return (
        <div className="demo">
            <header className="demo-header">
                <div className="demo-header-inner">
                    <Link to="/" className="back-link">
                        &larr; Back
                    </Link>
                    <h1 className="demo-title">Decision Log</h1>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? 'Cancel' : '+ New Decision'}
                    </button>
                </div>
            </header>

            <main className="demo-main">
                <div className="demo-container">
                    <div className="stats-bar">
                        <div className="stat">
                            <span className="stat-number">{decisions.length}</span>
                            <span className="stat-label">Total</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number stat-active">{activeCount}</span>
                            <span className="stat-label">Active</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number stat-superseded">
                                {supersededCount}
                            </span>
                            <span className="stat-label">Superseded</span>
                        </div>
                    </div>

                    {showForm && (
                        <form className="decision-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="dec-title">What was decided?</label>
                                <input
                                    id="dec-title"
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g. Switch from REST to GraphQL"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="dec-reason">Why was this decided?</label>
                                <textarea
                                    id="dec-reason"
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    placeholder="Explain the reasoning and context..."
                                    rows={3}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="dec-date">When?</label>
                                <input
                                    id="dec-date"
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-primary">
                                Log Decision
                            </button>
                        </form>
                    )}

                    <div className="filter-tabs">
                        {['all', 'active', 'superseded'].map((f) => (
                            <button
                                key={f}
                                className={`filter-tab ${filter === f ? 'active' : ''}`}
                                onClick={() => setFilter(f)}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)} (
                                {f === 'all'
                                    ? decisions.length
                                    : f === 'active'
                                        ? activeCount
                                        : supersededCount}
                                )
                            </button>
                        ))}
                    </div>

                    <div className="decisions-list">
                        {filtered.length === 0 ? (
                            <div className="empty-state">
                                <p>No decisions here yet.</p>
                                {filter !== 'all' && (
                                    <button
                                        className="btn-text"
                                        onClick={() => setFilter('all')}
                                    >
                                        View all decisions
                                    </button>
                                )}
                            </div>
                        ) : (
                            filtered.map((d) => (
                                <div key={d.id} className="decision-card">
                                    <div className="decision-top">
                                        <h3 className="decision-title">{d.title}</h3>
                                        <span className={`badge badge-${d.status}`}>
                                            {d.status}
                                        </span>
                                    </div>
                                    <p className="decision-reason">{d.reason}</p>
                                    <div className="decision-bottom">
                                        <span className="decision-date">
                                            {new Date(d.date).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric',
                                            })}
                                        </span>
                                        <div className="decision-actions">
                                            <button
                                                className="btn-text"
                                                onClick={() => toggleStatus(d.id)}
                                            >
                                                Mark {d.status === 'active' ? 'superseded' : 'active'}
                                            </button>
                                            <button
                                                className="btn-text btn-danger"
                                                onClick={() => removeDecision(d.id)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Demo