import { useState } from 'react'
import { X } from 'lucide-react'
import { createId } from '../utils/helpers'

export default function ProjectModal({ project, members = [], onClose, onSave }) {
    const [form, setForm] = useState(project ? {
        name: project.name,
        description: project.description || '',
        color: project.color || '#ff8358',
        memberIds: project.memberIds || [],
    } : { name: '', description: '', color: '#ff8358', memberIds: [] })

    const toggleMember = (id) => setForm((current) => ({
        ...current,
        memberIds: current.memberIds.includes(id)
            ? current.memberIds.filter((memberId) => memberId !== id)
            : [...current.memberIds, id],
    }))

    const submit = (event) => {
        event.preventDefault()
        if (!form.name.trim()) return
        onSave({ ...project, ...form, name: form.name.trim(), id: project?.id || createId('project') })
    }

    return (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
            <form className="modal" onSubmit={submit}>
                <div className="modal-header"><div><span className="eyebrow">{project ? 'Edit project' : 'New project'}</span><h2>{project ? 'Update project' : 'Create project'}</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button></div>
                <label>Project name<input autoFocus required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Project name" /></label>
                <label>Description<textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Describe this project" /></label>
                <div className="form-grid">
                    <label>Color<input type="color" value={form.color} onChange={(event) => setForm({ ...form, color: event.target.value })} /></label>
                    <label>Team members
                        <div className="member-checklist">
                            {members.map((member) => <label key={member.id} className="check-row"><input type="checkbox" checked={form.memberIds.includes(member.id)} onChange={() => toggleMember(member.id)} /><span>{member.name}</span></label>)}
                        </div>
                    </label>
                </div>
                <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" type="submit">{project ? 'Save changes' : 'Create project'}</button></div>
            </form>
        </div>
    )
}
