import { CheckSquare2, Home, LayoutGrid, Settings, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
    { label: 'Home', path: '/home', icon: Home },
    { label: 'My Tasks', path: '/tasks', icon: CheckSquare2 },
    { label: 'Projects', path: '/projects', icon: LayoutGrid },
    { label: 'Team', path: '/team', icon: Users },
]

export default function Sidebar({ counts }) {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-mark">T</div>
                <span>TaskFlow</span>
            </div>

            <nav className="nav-list" aria-label="Main navigation">
                {navItems.map(({ label, path, icon: Icon }) => (
                    <NavLink
                        key={label}
                        to={path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <Icon size={18} />
                        <span>{label}</span>
                        {label === 'My Tasks' && <small>{counts.total}</small>}
                    </NavLink>
                ))}
            </nav>

            <NavLink to="/settings" className={({ isActive }) => `nav-item settings ${isActive ? 'active' : ''}`}>
                <Settings size={18} /><span>Settings</span>
            </NavLink>

            <div className="user-card">
                <div className="avatar">AK</div>
                <div>
                    <strong>Adesh Kumar</strong>
                    <small>adeshkumar@gmail.com</small>
                </div>
            </div>
        </aside>
    )
}
