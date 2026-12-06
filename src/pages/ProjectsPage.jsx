import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Pencil, Plus, Trash2, Users } from 'lucide-react'
import ProjectModal from '../components/ProjectModal'
import { getTaskProgress } from '../utils/helpers'

export default function ProjectsPage() {
    const { tasks, projects, setProjects, members } = useOutletContext()
    const [modal, setModal] = useState(null)

    const saveProject = (project) => {
        setProjects((current) => current.some((item) => item.id === project.id)
            ? current.map((item) => item.id === project.id ? project : item)
            : [project, ...current])
        setModal(null)
    }

    const deleteProject = (id) => {
        if (window.confirm('Delete this project?')) setProjects((current) => current.filter((item) => item.id !== id))
    }

    return (
        <div className="content">
            <div className="page-heading">
                <div><span className="eyebrow">WORKSPACE</span><h1>Projects</h1><p>Organize work and assign team members.</p></div>
                <button className="primary-button" onClick={() => setModal({})}><Plus size={18} /> New Project</button>
            </div>
            <div className="project-grid">
                {projects.map((project) => {
                    const projectTasks = tasks.filter((task) => task.projectId === project.id || task.project === project.name)
                    const assigned = members.filter((member) => project.memberIds?.includes(member.id))
                    return (
                        <article className="project-card" key={project.id}>
                            <div className="project-card-header"><span className="project-color" style={{ background: project.color }} /><div className="project-actions"><button onClick={() => setModal(project)} aria-label="Edit project"><Pencil size={15} /></button><button onClick={() => deleteProject(project.id)} aria-label="Delete project"><Trash2 size={15} /></button></div></div>
                            <h3>{project.name}</h3><p>{project.description || 'No description'}</p>
                            <div className="project-members"><Users size={15} /><div className="avatar-stack">{assigned.slice(0, 4).map((member) => <span key={member.id} title={member.name}>{member.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>)}</div><small>{assigned.length} members</small></div>
                            <div className="project-progress"><span>{projectTasks.length} tasks</span><strong>{getTaskProgress(projectTasks)}%</strong></div>
                            <div className="progress-bar"><span style={{ width: `${getTaskProgress(projectTasks)}%`, background: project.color }} /></div>
                        </article>
                    )
                })}
            </div>
            {projects.length === 0 && <div className="empty-state"><h3>No projects yet</h3><p>Create a project to organize your tasks.</p></div>}
            {modal && <ProjectModal project={modal.id ? modal : null} members={members} onClose={() => setModal(null)} onSave={saveProject} />}
        </div>
    )
}
