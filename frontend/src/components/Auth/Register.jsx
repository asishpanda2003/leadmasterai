import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../../services/api';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            toast.success("Registration Successful! Please log in.");
            navigate('/login');
        } catch (error) {
            console.error('Registration failed:', error);
            toast.error('Registration failed. The email might already be in use.');
        }
    };

    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <div className="relative w-full max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl md:flex">
                <div className="relative md:w-1/2 hidden md:block bg-indigo-600 rounded-l-2xl p-8 text-white flex flex-col justify-between">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">LeadMasters AI Exam</h2>
                        <p className="text-indigo-200">Join us and take the first step towards your future.</p>
                    </div>
                    <div className="flex items-center justify-center">
                        <svg className="w-3/4 h-auto" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                           <path fill="#818CF8" d="M48.4,-57.5C62.9,-48.5,75.1,-33.4,77.7,-16.9C80.3,-0.4,73.3,17.5,62.8,32.3C52.3,47.1,38.3,58.8,22.4,65.1C6.5,71.4,-11.2,72.3,-27.4,66.8C-43.6,61.3,-58.3,49.4,-66.2,34.3C-74.1,19.2,-75.2,0.9,-70.5,-15.1C-65.8,-31.1,-55.3,-44.8,-42.2,-54C-29.1,-63.2,-14.5,-67.8,1.3,-69.1C17.2,-70.4,34,-66.5,48.4,-57.5Z" transform="translate(100 100)" />
                        </svg>
                    </div>
                    <div className="text-center text-indigo-300 text-sm">
                        &copy; {new Date().getFullYear()} LeadMasters AI. All rights reserved.
                    </div>
                </div>
                <div className="w-full md:w-1/2 p-8 sm:p-12">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Create Your Account</h2>
                    <p className="text-center text-gray-500 mb-8">Get started by filling out the form below.</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name Input */}
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                            </span>
                            <input 
                                type="text" 
                                name="name" 
                                placeholder="Full Name"
                                onChange={handleChange} 
                                required 
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200" 
                            />
                        </div>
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
                            Create Account
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <p className="text-gray-600">
                            Already have an account?{' '}
                            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition duration-200">
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
