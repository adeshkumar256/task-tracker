import { useOutletContext } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock3, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomePage() {
    const { counts } = useOutletContext()

    return (
        <div className="content">
            <div className="page-heading">
                <div><span className="eyebrow">DASHBOARD</span><h1>Good morning, Adesh</h1><p>Here is what is happening with your work.</p></div>
                <Link className="primary-button" to="/tasks"><Plus size={18} /> Manage Tasks</Link>
            </div>
            <div className="stats-grid">
                <div className="stat-card"><div className="stat-icon blue"><Clock3 size={20} /></div><div><span>Open tasks</span><strong>{counts.total - counts.completed}</strong></div></div>
                <div className="stat-card"><div className="stat-icon amber"><ArrowRight size={20} /></div><div><span>In progress</span><strong>{counts.progress}</strong></div></div>
                <div className="stat-card"><div className="stat-icon green"><CheckCircle2 size={20} /></div><div><span>Completed</span><strong>{counts.completed}</strong></div></div>
            </div>
        </div>
    )
}
