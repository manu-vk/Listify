import NewTaskForm from '../components/NewTaskForm'
import Sidebar from '../components/Sidebar'
function Dashboard() {

    return (
        <div className="min-h-[600px] w-full text-[#292929]  ">

            <div className="flex min-h-[calc(100vh-100px)] flex-col md:flex-row ">
                <Sidebar />

                <NewTaskForm />
            </div>
        </div>
    )
}

export default Dashboard
