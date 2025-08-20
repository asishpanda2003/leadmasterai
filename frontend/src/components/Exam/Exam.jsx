import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchQuestions, submitExam } from '../../services/api';

const Exam = () => {
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(2 * 60);
    const navigate = useNavigate();
    const timerRef = useRef(null);

    const stableNavigate = useCallback(navigate, []);

    const submitHandler = useCallback(async () => {
    try {
        const allQuestionIds = questions.map(q => q._id);
        const payload = { answers, allQuestionIds };
        const { data } = await submitExam(payload);
        
        stableNavigate('/result', { state: { result: data } });
    } catch (error) {
        console.error('Submit failed', error);
        alert('There was an error submitting your exam.');
    }
}, [answers, stableNavigate, questions]);

    useEffect(() => {
        if (!localStorage.getItem('userInfo')) {
            navigate('/login');
            return;
        }

        const loadQuestions = async () => {
            try {
                const { data } = await fetchQuestions();
                setQuestions(data);
            } catch (error) {
                console.error('Failed to fetch questions:', error);
                alert('Could not start exam. Please try again later.');
                navigate('/');
            }
        };
        loadQuestions();
    }, [navigate]);

    useEffect(() => {
        if (questions.length > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current);
                        submitHandler();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timerRef.current);
    }, [questions.length, submitHandler]);

    const handleOptionSelect = (questionId, option) => {
        setAnswers(prev => ({ ...prev, [questionId]: option }));
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const handleSubmit = () => {
        clearInterval(timerRef.current);
        submitHandler();
    };

    if (questions.length === 0) {
        return <div className="text-center text-xl font-semibold">Loading Exam...</div>;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
        <div className="max-w-3xl mx-auto">
            <div className="text-right text-2xl font-bold text-red-500 mb-4">
                Time Left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    Question {currentQuestionIndex + 1}/{questions.length}
                </h3>
                <p className="text-xl text-gray-800 mb-6">{currentQuestion.questionText}</p>
                <ul className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                        <li
                            key={index}
                            className={`block w-full text-left p-4 rounded-lg cursor-pointer transition duration-200 border-2 ${answers[currentQuestion._id] === option ? 'bg-indigo-100 border-indigo-500' : 'bg-gray-50 hover:bg-gray-100 border-gray-200'}`}
                            onClick={() => handleOptionSelect(currentQuestion._id, option)}
                        >
                            {option}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex justify-between mt-6">
                <button className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
                    Previous
                </button>
                {currentQuestionIndex === questions.length - 1 ? (
                    <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200" onClick={handleSubmit}>
                        Submit Exam
                    </button>
                ) : (
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200" onClick={handleNext}>
                        Next
                    </button>
                )}
            </div>
        </div>
    );
};
export default Exam;