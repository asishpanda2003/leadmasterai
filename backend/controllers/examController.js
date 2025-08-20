const { Question } = require('../models/Question');

exports.getQuestions = async (req, res) => {
    try {
        const questions = await Question.aggregate([{ $sample: { size: 5 } }]);
        res.json(questions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching questions' });
    }
};


exports.submitExam = async (req, res) => {
    const { answers, allQuestionIds } = req.body;

    if (!allQuestionIds || !Array.isArray(allQuestionIds)) {
        return res.status(400).json({ message: 'Missing question identifiers.' });
    }

    try {
        const allExamQuestions = await Question.find({ '_id': { $in: allQuestionIds } });

        let score = 0;
        allExamQuestions.forEach(question => {
            if (answers[question._id] && answers[question._id] === question.correctAnswer) {
                score++;
            }
        });
        
        const totalQuestions = allExamQuestions.length;
        res.status(200).json({
            totalQuestions: totalQuestions,
            correctAnswers: score,
            score: totalQuestions > 0 ? (score / totalQuestions) * 100 : 0
        });

    } catch (error) {
        res.status(500).json({ message: 'Error calculating score', error: error.message });
    }
};
