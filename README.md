LeadMasters AI - Full-Stack Exam Portal
This project is a full-stack web application designed as a candidate assessment for LeadMasters AI. It features a student-facing exam interface with user authentication, a timed quiz, and score calculation.

✨ Features
User Authentication: Secure user registration and login using JWT (JSON Web Tokens).

Timed Exam: A 30-minute countdown timer that automatically submits the exam when the time expires.

Dynamic Question Fetching: Fetches a randomized set of multiple-choice questions from the backend API for each exam session.

Interactive Exam Interface: Smooth navigation between questions with "Next" and "Previous" buttons.

Score Calculation: The backend calculates the user's score upon submission.

Result Display: A clean and clear results page showing the total questions, correct answers, and final percentage score.

Responsive UI: A modern and fully responsive user interface built with React, Vite, and Tailwind CSS.

🛠️ Technology Stack
This project was built using the MERN stack:

Frontend:

React.js (with Vite): A fast and modern JavaScript library for building user interfaces.

Tailwind CSS: A utility-first CSS framework for rapid UI development.

React Router: For client-side routing.

Axios: For making HTTP requests to the backend API.

React Toastify: For user-friendly notifications.

Backend:

Node.js: A JavaScript runtime environment.

Express.js: A web application framework for Node.js.

MongoDB: A NoSQL, document-oriented database.

Mongoose: An ODM (Object Data Modeling) library for MongoDB.

JWT (jsonwebtoken): For implementing token-based authentication.

bcrypt.js: For hashing user passwords.

CORS: For enabling cross-origin resource sharing.

🚀 Getting Started
Follow these instructions to set up and run the project on your local machine.

Prerequisites
Node.js (v14 or later)

npm (v6 or later)

MongoDB: You can use a local installation or a cloud service like MongoDB Atlas.

1. Clone the Repository
git clone <your-repository-url>
cd <repository-folder>

2. Backend Setup
Navigate to the backend directory:

cd backend

Install dependencies:

npm install

Create an environment file:
Create a file named .env in the backend directory and add the following variables. Replace the placeholder values with your actual data.

# Your MongoDB connection string
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/<database>?retryWrites=true&w=majority

# A strong, secret key for JWT
JWT_SECRET=your_super_secret_key_123

Start the backend server:

npm run dev

The server will start on http://localhost:5000. The first time it runs with an empty database, it will automatically seed the questions collection with 100 sample questions.

3. Frontend Setup
Open a new terminal and navigate to the frontend directory:

cd frontend

Install dependencies:

npm install

Start the frontend development server:

npm run dev

The application will open in your browser at http://localhost:5173 (or the next available port). The Vite proxy is pre-configured to forward API requests to the backend.

🧪 API Testing (Postman / cURL)
Here are the instructions for testing the backend API endpoints.

Base URL
http://localhost:5000

Authentication Endpoints
1. Register a New User
Method: POST

URL: /api/auth/register

Body (raw, JSON):

{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "password123"
}

2. Login a User
Method: POST

URL: /api/auth/login

Body (raw, JSON):

{
    "email": "john.doe@example.com",
    "password": "password123"
}

Action: Copy the token from the response body for use in authenticated requests.

Exam Endpoints
Note: These endpoints are protected and require a valid JWT in the Authorization header.

Header: Authorization: Bearer <your_jwt_token>

1. Get Exam Questions
Method: GET

URL: /api/exam/questions

Description: Fetches 5 random questions from the database.

2. Submit Exam and Get Result
Method: POST

URL: /api/exam/submit

Body (raw, JSON):

{
    "answers": {
        "60d5ec49e7a7c73b3c9b9b9b": "Paris",
        "60d5ec49e7a7c73b3c9b9b9c": "Mars"
    },
    "allQuestionIds": [
        "60d5ec49e7a7c73b3c9b9b9b",
        "60d5ec49e7a7c73b3c9b9b9c",
        "60d5ec49e7a7c73b3c9b9b9d",
        "60d5ec49e7a7c73b3c9b9b9e",
        "60d5ec49e7a7c73b3c9b9b9f"
    ]
}

Description: Submits the user's answers and the list of all question IDs from the exam. The backend calculates and returns the score based on all questions, including skipped ones.
