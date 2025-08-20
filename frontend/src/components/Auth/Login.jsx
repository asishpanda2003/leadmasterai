import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../../services/api';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await login(formData);
            localStorage.setItem('userInfo', JSON.stringify(data));
            toast.success("Login Successful! Welcome back.");
            navigate('/');
        } catch (error) {
            console.error('Login failed:', error);
            toast.error('Login failed. Please check your credentials.');
        }
    };

    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <div className="relative w-full max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl md:flex">
                <div className="relative md:w-1/2 hidden md:block bg-indigo-600 rounded-l-2xl p-8 text-white flex flex-col justify-between">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">LeadMasters AI Exam</h2>
                        <p className="text-indigo-200">Your journey to excellence starts here. Good luck!</p>
                    </div>
                    <div className="flex items-center justify-center">
                        <svg className="w-3/4 h-auto" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                            <path fill="#818CF8" d="M46.2,-46.2C59.2,-32.8,68.6,-16.4,68.6,0C68.6,16.4,59.2,32.8,46.2,46.2C32.8,59.2,16.4,68.6,0,68.6C-16.4,68.6,-32.8,59.2,-46.2,46.2C-59.2,32.8,-68.6,16.4,-68.6,0C-68.6,-16.4,-59.2,-32.8,-46.2,-46.2C-32.8,-59.2,-16.4,-68.6,0,-68.6C16.4,-68.6,32.8,-32.8,46.2,-46.2Z" transform="translate(100 100)" />
                        </svg>
                    </div>
                    <div className="text-center text-indigo-300 text-sm">
                        &copy; {new Date().getFullYear()} LeadMasters AI. All rights reserved.
                    </div>
                </div>

                <div className="w-full md:w-1/2 p-8 sm:p-12">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Welcome Back!</h2>
                    <p className="text-center text-gray-500 mb-8">Sign in to continue to your exam.</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path></svg>
                            </span>
                            <input 
                                type="email" 
                                name="email" 
                                placeholder="Email Address"
                                onChange={handleChange} 
                                required 
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200" 
                            />
                        </div>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                            </span>
                            <input 
                                type={showPassword ? 'text' : 'password'}
                                name="password" 
                                placeholder="Password"
                                onChange={handleChange} 
                                required 
                                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200" 
                            />
                            <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-indigo-600 cursor-pointer"
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                        <button 
                            type="submit" 
                            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 ease-in-out transform hover:-translate-y-1"
                        >
                            Login
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <p className="text-gray-600">
                            Don't have an account?{' '}
                            <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500 transition duration-200">
                                Sign up now
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
