export type NewTaskType = {
    title: string,
    text: string
}

export type Task = {
    id: number,
    title: string,
    text: string,
    user_id: number,
    createdAt: string,
    updatedAt: string
}

export type TaskStateType = {
    tasks: Task[],
    isLoading: boolean,
    error: string | null
}

export type TaskActionType =
    | { type: 'SET_LOADING', payload: boolean }
    | { type: 'SET_ERROR', payload: string }
    | { type: 'CLEAR_ERROR' }
    | { type: 'SET_TASKS', payload: Task[] }
    | { type: 'ADD_TASK', payload: Task }
    | { type: 'DELETE_TASK', payload: number }
    | { type: 'UPDATE_TASK', payload: Task }


export type TaskContextType = {
    state: TaskStateType,
    dispatch: React.Dispatch<TaskActionType>,
    getAllTasks: () => Promise<void>
    addTask: (task: NewTaskType) => Promise<void>
    deleteTask: (id: number) => Promise<void>
    updateTask: (id: number, task: NewTaskType) => Promise<void>
}


export const initialTaskState: TaskStateType = {
    tasks: [],
    isLoading: false,
    error: null
}