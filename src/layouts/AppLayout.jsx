import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import { seedTasks } from '../data/seedTasks'
import { seedProjects } from '../data/seedProjects'
import { seedMembers } from '../data/seedMembers'
import { loadStoredData, saveStoredData } from '../utils/storage'

export default function AppLayout() {
    const [search, setSearch] = useState('')
    const [tasks, setTasks] = useState(() => loadStoredData('taskflow-tasks', seedTasks))
    const [projects, setProjects] = useState(() => loadStoredData('taskflow-projects', seedProjects))
    const [members, setMembers] = useState(() => loadStoredData('taskflow-members', seedMembers))

    useEffect(() => saveStoredData('taskflow-tasks', tasks), [tasks])
    useEffect(() => saveStoredData('taskflow-projects', projects), [projects])
    useEffect(() => saveStoredData('taskflow-members', members), [members])

    const counts = {
        total: tasks.length,
        progress: tasks.filter((task) => task.status === 'in-progress').length,
        completed: tasks.filter((task) => task.status === 'completed').length,
    }

    return (
        <div className="app-shell">
            <Sidebar counts={counts} />
            <main className="main-area">
                <Header search={search} setSearch={setSearch} />
                <Outlet context={{ tasks, setTasks, projects, setProjects, members, setMembers, search, setSearch, counts }} />
            </main>
        </div>
    )
}
