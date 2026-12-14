import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

function DashboardLayout() {
    return (
        <div className="relative min-h-screen">
            <Navbar />

            <main style={{ paddingTop: '100px' }}>
                <Outlet />
            </main>
        </div>
    )
}

export default DashboardLayout