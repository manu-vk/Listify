
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'
import { toast } from 'react-toastify'
import { FaFacebookF } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { FaApple } from 'react-icons/fa'


function Register() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    })

    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)

            const response = await API.post('/auth/register', formData)

            toast.success(response.data.message)
            navigate('/login')

        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Registration failed'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="relative min-h-screen w-full overflow-x-hidden bg-white flex items-center justify-center px-4 pt-28 pb-10 sm:pt-32 sm:pb-10">
            {/* Background PNG */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage: "url('/Line5.png')",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "contain",
                    backgroundSize: "100% 100%",
                    opacity: 1
                }}
            />

            {/* Register Card */}
            <form
                onSubmit={handleSubmit}
                className="relative z-10 translate-y-8 sm:translate-y-12 md:translate-y-14 flex w-full max-w-[340px] sm:max-w-[420px] md:max-w-[480px] lg:max-w-[520px] min-h-[450px] sm:min-h-[480px] md:min-h-[520px] flex-col items-center rounded-[25px] sm:rounded-[32px] md:rounded-[38px] bg-white/60 px-5 sm:px-8 md:px-12 pt-10 sm:pt-14 md:pt-[90px] pb-10 sm:pb-12 md:pb-14 shadow-[0_12px_15px_-5px_rgba(35,65,110,0.20)] gap-5 sm:gap-6 md:gap-7"
            >

                {/* Heading */}
                <h1 className="mt-7 sm:mt-9 md:mt-14 text-center text-2xl sm:text-3xl font-bold text-blue-600">
                    Register
                </h1>

                <p className="text-center text-sm leading-6 text-gray-700 max-w-[300px] mx-auto mb-7">
                    Welcome! Sign in using your social account or email to continue with us.
                </p>

                {/* Social Login Icons */}
                <div className="flex justify-center items-center gap-5 mb-8">

                    <button
                        type="button"
                        aria-label="Facebook"
                        className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:-translate-y-1 transition"
                    >
                        <FaFacebookF className="text-blue-600 text-xl" />
                    </button>

                    <button
                        type="button"
                        aria-label="Google"
                        className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:-translate-y-1 transition"
                    >
                        <FcGoogle className="text-xl" />
                    </button>

                    <button
                        type="button"
                        aria-label="Apple"
                        className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:-translate-y-1 transition"
                    >
                        <FaApple className="text-black text-xl" />
                    </button>

                </div>

                {/* Input Fields */}
                <div className="flex w-full max-w-[380px] flex-col items-center gap-5 sm:gap-6 md:gap-7">

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={{ paddingLeft: '10px' }}
                        className="block w-full min-w-0 h-10 px-5 pl-5 border-b-2 border-b-gray-200 outline-none text-sm text-gray-700 placeholder:text-gray-400 focus:border-b-blue-500 transition"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{ paddingLeft: '10px' }}
                        className="block w-full min-w-0 h-10 px-5 pl-5 border-b-2 border-b-gray-200 outline-none text-sm text-gray-700 placeholder:text-gray-400 focus:border-b-blue-500 transition"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={6}
                        style={{ paddingLeft: '10px' }}
                        className="block w-full min-w-0 h-10 px-5 pl-5 border-b-2 border-b-gray-200 outline-none text-sm text-gray-700 placeholder:text-gray-400 focus:border-b-blue-500 transition"
                    />

                    {/* Register Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-32 sm:w-36 md:w-40 h-9 sm:h-10 rounded-lg bg-gray-100 text-sm sm:text-base text-gray-800 font-bold shadow-[0_4px_6px_rgba(0,0,0,0.15)] hover:bg-blue-600 hover:text-white transition duration-300 disabled:opacity-50">
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                    <p className=" mb-3 text-sm text-gray-600 text-center">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="font-semibold text-blue-600 hover:text-blue-800 hover:underline transition"
                        >
                            Login
                        </Link>
                    </p>

                </div>



            </form>
        </div>
    )
}

export default Register
