import { useState } from 'react'
import { X } from 'lucide-react'
import { createId } from '../utils/helpers'

export default function MemberModal({ member, onClose, onSave }) {
    const [form, setForm] = useState(member ? { name: member.name, email: member.email, role: member.role, color: member.color } : { name: '', email: '', role: 'Member', color: '#dce7ff' })

    const submit = (event) => {
        event.preventDefault()
        if (!form.name.trim() || !form.email.trim()) return
        onSave({ ...member, ...form, name: form.name.trim(), email: form.email.trim(), id: member?.id || createId('member') })
    }

    return (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
            <form className="modal" onSubmit={submit}>
                <div className="modal-header"><div><span className="eyebrow">{member ? 'Edit member' : 'New member'}</span><h2>{member ? 'Update team member' : 'Add team member'}</h2></div><button type="button" className="icon-button" onClick={onClose}><X size={19} /></button></div>
                <label>Full name<input autoFocus required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
                <label>Email address<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
                <div className="form-grid"><label>Role<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}><option>Member</option><option>Admin</option><option>Designer</option><option>Developer</option><option>Researcher</option><option>Manager</option></select></label><label>Avatar color<input type="color" value={form.color} onChange={(event) => setForm({ ...form, color: event.target.value })} /></label></div>
                <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" type="submit">{member ? 'Save changes' : 'Add member'}</button></div>
            </form>
        </div>
    )
}
