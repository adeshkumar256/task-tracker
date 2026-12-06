import { CalendarDays, Check, Circle, Pencil, Trash } from 'lucide-react'
import { formatDate, getInitials } from '../utils/helpers'

export default function TaskCard({ task, members = [], onToggle, onEdit, onDelete }) {
    const completed = task.status === 'completed'
    const assignee = members.find((member) => member.id === task.assigneeId)
    const date = task.dueDate
        ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : 'No date'

    return (
        <article className={`task-card ${completed ? 'completed' : ''}`}>
            <button
                className={`task-check ${completed ? 'checked' : ''}`}
                onClick={() => onToggle(task.id)}
                aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
            >
                {completed ? <Check size={15} /> : <Circle size={17} />}
            </button>
            <div className="task-content">
                <div className="task-title-row">
                    <h3>{task.title}</h3>
                    <span className={`priority ${task.priority?.toLowerCase() || 'medium'}`}>{task.priority}</span>
                </div>
                {task.description && <p>{task.description}</p>}
                <div className="task-meta">
                    <span className="project-dot">{task.project}</span>
                    <span><CalendarDays size={14} /> {formatDate(task.dueDate)}</span>
                    {assignee && <span className="assignee-chip" title={assignee.name}><span>{getInitials(assignee.name)}</span>{assignee.name}</span>}
                </div>
            </div>
            <div className="task-actions">
                <button className="more-button" onClick={() => onEdit(task)} aria-label="Edit task" title="Edit task">
                    <Pencil size={16} />
                </button>
                <button className="more-button" onClick={() => onDelete(task.id)} aria-label="Delete task" title="Delete task">
                    <Trash size={16} />
                </button>
            </div>
        </article>
    )
}
