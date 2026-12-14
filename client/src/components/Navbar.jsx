import { useLocation } from 'react-router-dom'
import { HiOutlineUserCircle } from 'react-icons/hi2'
import { AiFillBell } from "react-icons/ai";
import { AiFillMoon } from "react-icons/ai";
import { useState } from 'react'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Navbar() {
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)
    const isDashboard = ['/dashboard', '/todo-list'].includes(location.pathname)
    const navigate = useNavigate()
    const [profileOpen, setProfileOpen] = useState(false)

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')

        toast.success('Logged out successfully!')
        navigate('/login')
    }
    return (
        <nav className="absolute top-0 left-0 z-20 w-full h-20 border-b-2 border-black/10 flex items-center justify-between px-8">

            {/* Left Side - Logo */}
            <div className="relative left-10 flex items-center gap-3">
                <img
                    src="/Vector.png"
                    alt="Listify Logo"
                    className="w-10 h-10 object-contain"
                />

                <h1 className="text-3xl font-bold text-black">
                    Listify
                </h1>
            </div>

            {/* Right Side - Links */}
            {isDashboard ? (
                <div style={{ marginRight: '30px' }} className="flex items-center gap-5">
                    <button type="button" >
                        <AiFillMoon size={22} />
                    </button>
                    <button type="button">
                        <AiFillBell size={22} />
                    </button>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setProfileOpen(!profileOpen)}
                        >
                            <HiOutlineUserCircle size={25} />
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 top-10 w-32 rounded-md border bg-white shadow-lg">
                                <button
                                    onClick={handleLogout}
                                    className="w-full p-10text-left text-sm hover:bg-gray-100"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <>
                    {/* Desktop Links */}
                    <div style={{ marginRight: '30px' }} className="hidden sm:flex items-center gap-5">
                        <a href="#about">About</a>
                        <a href="#contact">Contact</a>
                    </div>

                    {/* Mobile Toggle Button */}
                    <button
                        type="button"
                        className="sm:hidden mr-[30px] text-2xl"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
                    </button>

                    {/* Mobile Dropdown */}
                    {menuOpen && (
                        <div className="absolute top-20 right-[30px] w-40 rounded-lg bg-white shadow-lg border flex flex-col sm:hidden">
                            <a
                                href="#about"
                                onClick={() => setMenuOpen(false)}
                                className="px-5 py-3 hover:bg-gray-100"
                            >
                                About
                            </a>
                            <a
                                href="#contact"
                                onClick={() => setMenuOpen(false)}
                                className="px-5 py-3 hover:bg-gray-100"
                            >
                                Contact
                            </a>
                        </div>
                    )}
                </>
            )}
        </nav>
    )
}

export default Navbar