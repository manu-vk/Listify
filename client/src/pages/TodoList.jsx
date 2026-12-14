import { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import Sidebar from '../components/Sidebar'
import { MdDeleteOutline } from 'react-icons/md'
import { toast } from 'react-toastify'

function TodoList() {
    const { tasks, fetchTasks, updateTask, deleteTask } = useAppContext()
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')


    useEffect(() => {
        fetchTasks()
    }, [])
    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())

        const matchesStatus =
            statusFilter === 'All' || task.status === statusFilter

        return matchesSearch && matchesStatus
    })
    const toggleTask = async (task) => {
        try {
            const newStatus =
                task.status === 'Completed' ? 'Pending' : 'Completed'

            await updateTask(task._id, {
                status: newStatus
            })
            

        } catch (error) {
            console.log(error.response?.data || error.message)
            toast.success('Task status failed!')
        }
    }

    const addTask = () => {
        setTasks([
            ...tasks,
            {
                id: Date.now(),
                title: '📖 Read',
                color: '#E5F3FC',
                completed: false
            }
        ])
    }
    const handleDeleteTask = async (id) => {
        try {
            await deleteTask(id)
            toast.success('Task deleted successfully!')
        } catch (error) {
            console.log(error.response?.data || error.message)
            toast.error('Task deletion failed')
        }
    }

    return (
        <div className="flex min-h-[calc(100vh-100px)] flex-col md:flex-row ">

            <Sidebar />

            <main style={{ paddingLeft: '20px' }} className="relative min-w-0 flex-1 p-4 sm:p-6">

                <h1 className="mb-5 text-xl font-bold">
                    Today
                </h1>
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ marginTop: '10px', marginBottom: "10px", padding: "5px" }}
                    className="mb-4 w-full max-w-md rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                />
                <select style={{padding: "6px" }}
                    className="mb-4 w-210px max-w-md rounded-md border border-gray-300 px-4 py-2 outline-none focus:border"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Tasks</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

               <div className="flex w-full max-w-[1000px] flex-col gap-2">

                    {filteredTasks.length === 0 ? (
                        <p>No tasks found</p>
                    ) : (
                        filteredTasks.map(task => (
                            <div
                                key={task._id}
                                style={{
                                    backgroundColor: task.color || '#FFF5BF',
                                    padding: '15px'
                                }}
                                className="flex items-center gap-3 rounded-md"
                            >
                                <input
                                    type="checkbox"
                                    checked={task.status === 'Completed'}
                                    onChange={() => toggleTask(task)}
                                    className="h-4 w-4 cursor-pointer"
                                />


                                <span className={`text-xs ${task.status === 'Completed'
                                    ? 'line-through text-gray-400'
                                    : ''
                                    }`}>
                                    {task.title}
                                </span>
                                <button
                                    onClick={() => handleDeleteTask(task._id)}
                                    style={{ marginLeft: 'auto', color: '#1b1919', fontSize: '20px' }}
                                    title="Delete task"
                                >
                                    <MdDeleteOutline />
                                </button>
                            </div>
                        ))
                    )}

                </div>

                <button
                    onClick={addTask}
                    style={{
                        position: 'fixed',
                        right: '20px',
                        bottom: '40px',
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        backgroundColor: 'white',
                        boxShadow: '0 2px 5px #ccc',
                        fontSize: '22px'
                    }}
                >
                    +
                </button>

            </main>
        </div>
    )
}

export default TodoList
