const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
});

const Question = mongoose.model("Question", QuestionSchema);

const seedQuestions = async () => {
  try {
    await Question.deleteMany({});
    console.log("🗑️ Existing questions cleared");

    const questions = [
      {
        questionText: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correctAnswer: "Paris",
      },
      {
        questionText: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        correctAnswer: "Mars",
      },
      {
        questionText: "What is the main component of the sun?",
        options: ["Liquid Lava", "Gas", "Molten Iron", "Rock"],
        correctAnswer: "Gas",
      },
      {
        questionText: "What does `useState` return?",
        options: [
          "A single value",
          "An object with a value and a setter function",
          "An array with the current state and a function to update it",
          "A function to fetch data",
        ],
        correctAnswer:
          "An array with the current state and a function to update it",
      },
      {
        questionText: "What is the purpose of `React.Fragment`?",
        options: [
          "To create a new DOM element",
          "To group a list of children without adding extra nodes to the DOM",
          "To handle errors in components",
          "To define a component's props",
        ],
        correctAnswer:
          "To group a list of children without adding extra nodes to the DOM",
      },
      {
        questionText: "How can you conditionally render a component in React?",
        options: [
          "Using a `for` loop",
          "Using CSS `display: none`",
          "Using `if` statements or ternary operators inside JSX",
          "It's not possible",
        ],
        correctAnswer: "Using `if` statements or ternary operators inside JSX",
      },
      {
        questionText: "What is prop drilling?",
        options: [
          "A performance optimization technique",
          "Passing props down through multiple levels of nested components",
          "A way to fetch data in React",
          "A state management pattern",
        ],
        correctAnswer:
          "Passing props down through multiple levels of nested components",
      },
      {
        questionText: "Which hook can be used to avoid prop drilling?",
        options: ["useState", "useEffect", "useContext", "useRef"],
        correctAnswer: "useContext",
      },
      {
        questionText: "What is a higher-order component (HOC)?",
        options: [
          "A component that renders another component",
          "A function that takes a component and returns a new component with additional props or logic",
          "A custom hook",
          "A parent component",
        ],
        correctAnswer:
          "A function that takes a component and returns a new component with additional props or logic",
      },
      {
        questionText: "What is the purpose of the `useCallback` hook?",
        options: [
          "To memoize a function, preventing it from being recreated on every render",
          "To perform side effects",
          "To manage component state",
          "To access DOM elements",
        ],
        correctAnswer:
          "To memoize a function, preventing it from being recreated on every render",
      },
      {
        questionText: "What is the purpose of the `useMemo` hook?",
        options: [
          "To memoize a computed value, preventing it from being re-calculated on every render",
          "To create a mutable ref object",
          "To handle component lifecycle events",
          "To fetch data from an API",
        ],
        correctAnswer:
          "To memoize a computed value, preventing it from being re-calculated on every render",
      },
      {
        questionText:
          "In React Router, which component is used to create a link to another route?",
        options: ["<Route>", "<Router>", "<Link>", "<a>"],
        correctAnswer: "<Link>",
      },
      {
        questionText: "What is the role of `useReducer`?",
        options: [
          "To manage complex state logic in a predictable way, similar to Redux",
          "To reduce the bundle size of the application",
          "To handle routing",
          "To replace `useState` in all cases",
        ],
        correctAnswer:
          "To manage complex state logic in a predictable way, similar to Redux",
      },
      {
        questionText: "How do you handle forms in React?",
        options: [
          "By using controlled components where form data is handled by the component's state",
          "By letting the DOM handle the form data directly",
          "By using jQuery",
          "React cannot handle forms",
        ],
        correctAnswer:
          "By using controlled components where form data is handled by the component's state",
      },
      {
        questionText: "What is lifting state up in React?",
        options: [
          "Moving state to a higher-level parent component to share it among siblings",
          "Storing state in the browser's local storage",
          "Using a global state management library",
          "Encrypting the state",
        ],
        correctAnswer:
          "Moving state to a higher-level parent component to share it among siblings",
      },
      {
        questionText: "What is the `children` prop?",
        options: [
          "A prop that contains the content between the opening and closing tags of a component",
          "A prop to define the number of child components",
          "A special keyword in JavaScript",
          "A method to clone components",
        ],
        correctAnswer:
          "A prop that contains the content between the opening and closing tags of a component",
      },
      {
        questionText: "What is the purpose of `useRef`?",
        options: [
          "To create a mutable object that persists across renders without causing a re-render",
          "To refer to another component",
          "To manage component state",
          "To define component props",
        ],
        correctAnswer:
          "To create a mutable object that persists across renders without causing a re-render",
      },
      {
        questionText: "Can you use hooks inside a class component?",
        options: [
          "Yes, with a special syntax",
          "No, hooks only work in functional components",
          "Only the `useState` hook",
          "Only the `useEffect` hook",
        ],
        correctAnswer: "No, hooks only work in functional components",
      },
      {
        questionText: "What is the dependency array in `useEffect` for?",
        options: [
          "To specify which state or prop changes should trigger the effect to re-run",
          "To list the component's dependencies",
          "To import external libraries",
          "To define the component's props",
        ],
        correctAnswer:
          "To specify which state or prop changes should trigger the effect to re-run",
      },
      {
        questionText:
          "If you provide an empty dependency array `[]` to `useEffect`, when does the effect run?",
        options: [
          "On every render",
          "Only once, after the initial render",
          "When the component unmounts",
          "It never runs",
        ],
        correctAnswer: "Only once, after the initial render",
      },
    ];

    await Question.insertMany(questions);
    console.log("Database reseeded with sample questions!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
};

module.exports = { Question, seedQuestions };
