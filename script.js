
// 1. Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which language is used for web page styling?",
        answer: "css"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which programming language is used for web development?",
        answer: "javascript"
    },
    {
        question: "How many days are there in a week?",
        answer: "7"
    }
];


// 2. Function to Run the Quiz
function runQuiz() {

    // 3. Score Initialization
    let score = 0;

    // 4. Loop Through Questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Prompt for User Input
        let userAnswer = prompt(quizQuestions[i].question);

        // 6. Normalize the Input
        userAnswer = userAnswer.toLowerCase().trim();

        // 7. Check the Answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // 8. Immediate Feedback
            alert("Correct Answer! Well Done!");

        } else {

            alert(
                "Wrong Answer! The correct answer is: " +
                quizQuestions[i].answer
            );

        }
    }

    // 9. Display Final Score
    alert(
        "Quiz Completed!\nYour Final Score: " +
        score + " out of " + quizQuestions.length
    );
}


// Run the Quiz
runQuiz();
