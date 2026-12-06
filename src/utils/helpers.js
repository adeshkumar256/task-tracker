export function createId(prefix = 'item') {
    const suffix = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`
    return `${prefix}-${suffix}`
}

export function getInitials(name = '') {
    return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || '?'
}

export function formatDate(date) {
    if (!date) return 'No date'
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(`${date}T00:00:00`))
}

export function getTaskProgress(tasks) {
    if (!tasks.length) return 0
    const completed = tasks.filter((task) => task.status === 'completed').length
    return Math.round((completed / tasks.length) * 100)
}
