import { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
function NewTaskForm() {
    const { createTask } = useAppContext()
    const [taskName, setTaskName] = useState('')
    const [description, setDescription] = useState('')
    const [selectedColor, setSelectedColor] = useState('#B9F0C8')
    const [repeatEnabled, setRepeatEnabled] = useState(true)
    const [repeatType, setRepeatType] = useState('Weekly')
    const [selectedDays, setSelectedDays] = useState(['Sat', 'Sun'])
    const [selectedTag, setSelectedTag] = useState('')

    const colors = [
        '#B9F0C8', '#C46AD5', '#F7D6C8', '#C8F3F3',
        '#F5F56A', '#43ED36', '#52EBD0', '#6485F5',
        '#A17AF2', '#D13AE8', '#D47A98', '#F00000',
        '#EDEBED'
    ]
    const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const toggleDay = (day) => {
        setSelectedDays(prev =>
            prev.includes(day)
                ? prev.filter(item => item !== day)
                : [...prev, day]
        )
    }

    const handleCreateTask = async () => {
        if (!taskName.trim()) {
            alert('Please enter a task name')
            return
        }

        try {
            await createTask({
                title: taskName,
                description: description,
                status: 'Pending',
                color: selectedColor,
                tag: selectedTag
            })

            toast.success('Task created successfully!')

            setTaskName('')
            setDescription('')

        } catch (error) {
            console.log(error.response?.data || error.message)
            toast.error(error.response?.data?.message || 'Task creation failed')
        }
    }
    return (
        <div>
            {/* RIGHT WORKSPACE */}
            <main style={{ paddingLeft: '20px' }} className="min-w-0 flex-1 py-6">

                {/* Heading */}
                <div className="mb-6 flex items-center gap-1">
                    <h1 className="text-2xl font-extrabold">New Task</h1>

                    <span className="relative inline-flex text-2xl">
                        ☻
                        <span className="absolute -top-0 right-0 text-sm font-bold">
                            +
                        </span>
                    </span>
                </div>

                {/* Task Inputs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: "10px" }}>
                    <input
                        type="text"
                        placeholder="Name your new task"
                        value={taskName}
                        style={{ padding: '10px', }}
                        onChange={e => setTaskName(e.target.value)}
                        className="rounded-lg  h-11 w-full border-b border-gray-300 bg-[#F8F9FA] px-3 text-sm outline-none focus:border-gray-600"
                    />

                    <textarea
                        placeholder="Describe your new task"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        style={{ padding: '10px', }}
                        rows={1}
                        className=" rounded-lg h-11 w-full resize-none border-b border-gray-300 bg-[#F8F9FA] px-3 py-3 text-sm outline-none focus:border-gray-600"
                    />
                </div>

                {/* Card Color */}
                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px', }} className="mt-7">
                    <h3 className="mb-5 text-sm font-bold">Card Color</h3>

                    <div className="flex flex-wrap items-center gap-10">
                        {colors.map(color => (
                            <button
                                key={color}
                                type="button"
                                onClick={() => setSelectedColor(color)}
                                style={{ backgroundColor: color }}
                                className={`h-8 w-8 shrink-0 rounded-full border border-gray-200
                                        ${selectedColor === color
                                        ? 'ring-2 ring-gray-400 ring-offset-2'
                                        : ''}
                                    `}
                            />
                        ))}
                    </div>
                </div>

                {/* Repeat and Tags */}
                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '20px', padding: "10px" }} className="mt-7 rounded-md bg-[#F8F9FA] p-5 shadow-[0_2px_4px_rgba(0,0,0,0.20)]">

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

                        {/* Repeat */}
                        <div>
                            <h2 className="mb-3 text-sm font-bold">Repeat</h2>

                            <div className="flex items-center justify-between border-b border-gray-300 pb-3">
                                <span className="text-xs text-gray-600">
                                    Set a cycle for your task
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setRepeatEnabled(!repeatEnabled)}
                                    className={`relative h-4 w-8 rounded-full transition
                                            ${repeatEnabled ? 'bg-black' : 'bg-gray-300'}`}
                                >
                                    <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition
                                            ${repeatEnabled ? 'right-0.5' : 'left-0.5'}`}
                                    />
                                </button>
                            </div>

                            {repeatEnabled && (
                                <>
                                    <div style={{ marginTop: '20px', padding: "5px" }} className="mt-4 flex rounded-full bg-[#EAEAEA] p-1">
                                        {['Daily', 'Weekly', 'Monthly'].map(type => (
                                            <button
                                                key={type}
                                                type="button"
                                                onClick={() => setRepeatType(type)} style={{ padding: "5px" }}
                                                className={`flex-1 rounded-full py-1.5 text-xs
                                                        ${repeatType === type
                                                        ? 'bg-white font-semibold shadow-sm'
                                                        : 'text-gray-500'}
                                                    `}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-b border-gray-300 pb-4">
                                        {weekdays.map(day => (
                                            <button
                                                key={day}
                                                type="button"
                                                onClick={() => toggleDay(day)}
                                                style={{ marginTop: '20px', padding: "5px" }}
                                                className={`h-7 w-7 rounded-full text-[10px]
                                                        ${selectedDays.includes(day)
                                                        ? 'bg-[#E6E6E6] text-gray-900'
                                                        : 'bg-white text-gray-500'}
                                                    `}
                                            >
                                                {day}
                                            </button>
                                        ))}
                                    </div>

                                    <div style={{ marginTop: '20px', padding: '20px' }} className="mt-4 flex items-center justify-between border-b border-gray-300 pb-3">
                                        <span className="text-xs">Repeat</span>
                                        <button type="button" className="text-xs">
                                            Every week ›
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Tags */}
                        <div>
                            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '20px', }} className="border-b border-gray-300 pb-3">
                                <label className="text-xs text-gray-600">
                                    Set a tag for your task
                                </label>
                            </div>

                            <div style={{ marginTop: '20px', padding: "5px" }} className="mt-4 flex flex-wrap gap-3">
                                {['Daily Routine', 'Add More +', 'Study Routine'].map(tag => (
                                    <button
                                        key={tag}
                                        type="button"
                                        onClick={() => setSelectedTag(tag === 'Add More +' ? '' : tag)}
                                        style={{ padding: "5px" }}
                                        className={`rounded-full border border-gray-200 px-3 py-1.5 text-xs
                                                ${selectedTag === tag
                                                ? 'bg-black text-white'
                                                : 'bg-white text-gray-700'}
                                            `}
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

            </main>


            {/* Create Button */}
            <button
                type="button"
                onClick={handleCreateTask}
                className="fixed bottom-7 right-7 flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F6F6] text-xl font-bold shadow-md transition hover:bg-[#B9F0C8]"
                aria-label="Create task"
            >
                ✓
            </button>

        </div>
    )
}

export default NewTaskForm