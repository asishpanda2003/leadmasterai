import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Result = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const result = location.state?.result;

    useEffect(() => {
        if (!localStorage.getItem('userInfo') || !result) {
            navigate('/');
        }
    }, [navigate, result]);

    if (!result) {
        return null;
    }

    const { totalQuestions, correctAnswers, score } = result;

    return (
        <div className="max-w-2xl mx-auto text-center bg-white p-10 rounded-xl shadow-lg">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Exam Result</h2>
            <div className="space-y-4 text-lg text-gray-700">
                <p>Total Questions: <span className="font-semibold">{totalQuestions}</span></p>
                <p>Correct Answers: <span className="font-semibold text-green-600">{correctAnswers}</span></p>
                <p className="text-2xl font-bold mt-4">
                    Your Score: <span className="text-indigo-600">{Number(score).toFixed(2)}%</span>
                </p>
            </div>
            <button
                className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300 ease-in-out"
                onClick={() => navigate('/')}
            >
                Back to Home
            </button>
        </div>
    );
};

export default Result;