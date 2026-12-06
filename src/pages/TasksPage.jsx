import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Plus, SlidersHorizontal } from 'lucide-react'
import Stats from '../components/Stats'
import TaskList from '../components/TaskList'
import TaskModal from '../components/TaskModal'

const filters = ['All', 'To do', 'In progress', 'Completed']

export default function TasksPage() {
    const { tasks, setTasks, projects, members, search, counts } = useOutletContext()
    const [filter, setFilter] = useState('All')
    const [modal, setModal] = useState(null)

    const visibleTasks = useMemo(() => {
        const normalized = search.trim().toLowerCase()
        return tasks.filter((task) => {
            const matchesSearch = !normalized || [task.title, task.description, task.project]
                .some((value) => value?.toLowerCase().includes(normalized))
            const matchesFilter = filter === 'All'
                || (filter === 'To do' && task.status === 'todo')
                || (filter === 'In progress' && task.status === 'in-progress')
                || (filter === 'Completed' && task.status === 'completed')
            return matchesSearch && matchesFilter
        })
    }, [tasks, search, filter])

    const toggleTask = (id) => {
        setTasks((current) => current.map((task) =>
            task.id === id ? { ...task, status: task.status === 'completed' ? 'todo' : 'completed' } : task
        ))
    }

    const deleteTask = (id) => {
        if (window.confirm('Delete this task?')) setTasks((current) => current.filter((task) => task.id !== id))
    }

    const saveTask = (task) => {
        setTasks((current) => current.some((item) => item.id === task.id)
            ? current.map((item) => item.id === task.id ? task : item)
            : [task, ...current])
        setModal(null)
    }

    return (
        <div className="content">
            <div className="page-heading">
                <div><span className="eyebrow">OVERVIEW</span><h1>My Tasks</h1><p>Stay organized and keep moving forward.</p></div>
                <button className="primary-button" onClick={() => setModal({})}><Plus size={18} /> Add Task</button>
            </div>
            <Stats counts={counts} />
            <section className="tasks-section">
                <div className="task-toolbar">
                    <div className="filters">
                        {filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}
                    </div>
                    <button className="filter-button"><SlidersHorizontal size={16} /> Filter</button>
                </div>
                <TaskList tasks={visibleTasks} members={members} onToggle={toggleTask} onEdit={(task) => setModal(task)} onDelete={deleteTask} />
            </section>
            {modal && <TaskModal task={modal.id ? modal : null} projects={projects} members={members} onClose={() => setModal(null)} onSave={saveTask} />}
        </div>
    )
}
