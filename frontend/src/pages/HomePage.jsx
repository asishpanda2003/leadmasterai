import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const handleStartExam = () => {
        if (userInfo) {
            navigate('/exam');
        } else {
            navigate('/login');
        }
    };
    
    return (
        <div className="text-center bg-white p-10 rounded-xl shadow-lg">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to the Exam Portal</h1>
            <p className="text-gray-600 text-lg mb-8">Test your knowledge with our online assessment.</p>
            <button 
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105"
                onClick={handleStartExam}
            >
                Start Exam
            </button>
        </div>
    );
};
export default HomePage;




