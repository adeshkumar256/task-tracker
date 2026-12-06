import { useState } from 'react'
import { X } from 'lucide-react'
import { createId } from '../utils/helpers'

export default function TaskModal({ task, projects = [], members = [], onClose, onSave }) {
    const [form, setForm] = useState(task ? {
        title: task.title,
        description: task.description || '',
        projectId: task.projectId || projects.find((project) => project.name === task.project)?.id || '',
        priority: task.priority || 'Medium',
        status: task.status || 'todo',
        dueDate: task.dueDate || '',
        assigneeId: task.assigneeId || '',
    } : {
        title: '', description: '', projectId: projects[0]?.id || '', priority: 'Medium', status: 'todo', dueDate: '', assigneeId: '',
    })

    const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))

    const submit = (event) => {
        event.preventDefault()
        if (!form.title.trim()) return
        const project = projects.find((item) => item.id === form.projectId)
        onSave({
            ...task,
            ...form,
            title: form.title.trim(),
            project: project?.name || 'Personal',
            id: task?.id || createId('task'),
        })
    }

    return (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
            <form className="modal" onSubmit={submit}>
                <div className="modal-header">
                    <div><span className="eyebrow">{task ? 'Edit task' : 'New task'}</span><h2>{task ? 'Update task' : 'Add a task'}</h2></div>
                    <button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button>
                </div>
                <label>Task name<input autoFocus required value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="What needs to be done?" /></label>
                <label>Description<textarea value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="Add a short description" /></label>
                <div className="form-grid">
                    <label>Project<select value={form.projectId} onChange={(event) => update('projectId', event.target.value)}><option value="">Personal</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></label>
                    <label>Assignee<select value={form.assigneeId} onChange={(event) => update('assigneeId', event.target.value)}><option value="">Unassigned</option>{members.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}</select></label>
                    <label>Priority<select value={form.priority} onChange={(event) => update('priority', event.target.value)}><option>Low</option><option>Medium</option><option>High</option></select></label>
                    <label>Status<select value={form.status} onChange={(event) => update('status', event.target.value)}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></label>
                    <label>Due date<input type="date" value={form.dueDate} onChange={(event) => update('dueDate', event.target.value)} /></label>
                </div>
                <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" type="submit">{task ? 'Save changes' : 'Create task'}</button></div>
            </form>
        </div>
    )
}
