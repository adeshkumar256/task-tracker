import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import MemberModal from '../components/MemberModal'
import { getInitials } from '../utils/helpers'

export default function TeamPage() {
    const { members, setMembers, projects, setProjects } = useOutletContext()
    const [modal, setModal] = useState(null)

    const saveMember = (member) => {
        setMembers((current) => current.some((item) => item.id === member.id)
            ? current.map((item) => item.id === member.id ? member : item)
            : [member, ...current])
        setModal(null)
    }

    const deleteMember = (id) => {
        if (!window.confirm('Remove this team member?')) return
        setMembers((current) => current.filter((member) => member.id !== id))
        setProjects((current) => current.map((project) => ({
            ...project,
            memberIds: (project.memberIds || []).filter((memberId) => memberId !== id),
        })))
    }

    return (
        <div className="content">
            <div className="page-heading">
                <div><span className="eyebrow">COLLABORATION</span><h1>Team</h1><p>Manage members and their project assignments.</p></div>
                <button className="primary-button" onClick={() => setModal({})}><Plus size={18} /> Add Member</button>
            </div>
            <div className="team-grid">
                {members.map((member) => {
                    const assignedProjects = projects.filter((project) => project.memberIds?.includes(member.id))
                    return (
                        <article className="team-card" key={member.id}>
                            <div className="team-card-actions">
                                <button onClick={() => setModal(member)} aria-label="Edit member"><Pencil size={15} /></button>
                                <button onClick={() => deleteMember(member.id)} aria-label="Remove member"><Trash2 size={15} /></button>
                            </div>
                            <div className="member-avatar" style={{ background: member.color }}>{getInitials(member.name)}</div>
                            <h3>{member.name}</h3><p>{member.email}</p><span className="role-badge">{member.role}</span>
                            <div className="assigned-projects"><span>Projects</span><strong>{assignedProjects.map((project) => project.name).join(', ') || 'None assigned'}</strong></div>
                        </article>
                    )
                })}
            </div>
            {members.length === 0 && <div className="empty-state"><h3>No team members</h3><p>Add someone to start collaborating.</p></div>}
            {modal && <MemberModal member={modal.id ? modal : null} onClose={() => setModal(null)} onSave={saveMember} />}
        </div>
    )
}
