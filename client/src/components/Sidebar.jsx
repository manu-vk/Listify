import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

function Sidebar() {
    const navigate = useNavigate()
    const { tasks } = useAppContext()

    const pendingCount = tasks.filter(
        task => task.status !== 'Completed'
    ).length

    const dailyCount = tasks.filter(
        task => task.tag === 'Daily Routine'
    ).length

    const studyCount = tasks.filter(
        task => task.tag === 'Study Routine'
    ).length

    const today = new Date()

    const currentMonth = today.getMonth()
    const currentYear = today.getFullYear()

    const monthName = today.toLocaleString('default', {
        month: 'long'
    })

    const firstDay = new Date(currentYear, currentMonth, 1).getDay()

    // Monday = 0, Sunday = 6
    const startDay = (firstDay + 6) % 7

    const daysInMonth = new Date(
        currentYear,
        currentMonth + 1,
        0
    ).getDate()

    const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

    const calendarDates = [
        ...Array.from({ length: startDay }, (_, i) => ({
            date: new Date(currentYear, currentMonth, -startDay + i + 1).getDate(),
            currentMonth: false
        })),

        ...Array.from({ length: daysInMonth }, (_, i) => ({
            date: i + 1,
            currentMonth: true
        }))
    ]

    return (
        <aside
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '40px',
                padding: '10px'
            }}
            className="  w-full shrink-0 border-b border-gray-200 px-5 py-16 md:w-[25%] md:max-w-[260px] md:border-b-0 md:border-r">

            <div className="flex flex-col gap-10">
                {/* Calendar */}
                <div>
                    <div className="mb-5 flex items-center justify-between px-2">
                        <h2 className="text-sm font-semibold">{monthName}</h2>
                        <span className="text-xs text-gray-500">{currentYear}</span>
                    </div>

                    <div className="grid grid-cols-7 gap-y-3 text-center">
                        {weekdays.map(day => (
                            <span key={day} className="text-[10px] text-gray-500">
                                {day}
                            </span>
                        ))}

                        {calendarDates.map((item, index) => {
                            const isToday =
                                item.currentMonth &&
                                item.date === today.getDate()

                            return (
                                <div key={index} className="flex justify-center">
                                    <span
                                        className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px]
                    ${item.currentMonth ? 'text-gray-800' : 'text-gray-400'}
                    ${isToday ? 'bg-[#B9F0C8] font-semibold' : ''}
                `}
                                    >
                                        {item.date}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Tasks */}
            <div
                onClick={() => navigate('/todo-list')}
                style={{ padding: '10px', cursor: 'pointer' }}
                className="flex items-center justify-between rounded-sm bg-[#F5F6F6] px-3 py-3"
            >
                <span className="text-sm">Today</span>
                <span className="text-sm">{pendingCount}</span>

            </div>


            {/* Lists */}
            <div className="">
                <h2 className="mb-5 text-sm font-bold">Lists</h2>

                <div style={{ padding: '10px', }} className="space-y-6 px-3">
                    <div className="flex justify-between text-sm">
                        <span>Daily Routine</span>
                        <span>{dailyCount}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span>Study</span>
                        <span>{studyCount}</span>
                    </div>
                </div>
            </div>

        </aside>
    )
}

export default Sidebar