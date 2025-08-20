import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ExamPage from './pages/ExamPage';
import ResultPage from './pages/ResultPage';
 import { ToastContainer, toast } from 'react-toastify';

function App() {
    return (
        <Router>
            <ToastContainer />
            <div className="bg-gray-100 min-h-screen font-sans">
                <Navbar />
                <main className="container mx-auto px-4 pt-24 pb-12">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/exam" element={<ExamPage />} />
                        <Route path="/result" element={<ResultPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;