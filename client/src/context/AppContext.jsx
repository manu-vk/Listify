
import { createContext, useContext, useState } from 'react'
import API from '../services/api'

const AppContext = createContext()

export const AppProvider = ({ children }) => {
    const [tasks, setTasks] = useState([])

    // Fetch all tasks
    const fetchTasks = async () => {
        try {
            const response = await API.get('/tasks')
            setTasks(response.data.tasks)
        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    // Create new task
    const createTask = async (taskData) => {
        const response = await API.post('/tasks', taskData)

        await fetchTasks()

        return response.data
    }

    // Update task
    const updateTask = async (id, taskData) => {
        const response = await API.put(`/tasks/${id}`, taskData)

        await fetchTasks()

        return response.data
    }

    // Delete task
    const deleteTask = async (id) => {
        const response = await API.delete(`/tasks/${id}`)

        await fetchTasks()

        return response.data
    }

    return (
        <AppContext.Provider
            value={{
                tasks,
                fetchTasks,
                createTask,
                updateTask,
                deleteTask
            }}
        >
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => useContext(AppContext)
