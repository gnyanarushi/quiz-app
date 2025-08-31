const quizContainer = document.getElementById('quiz-container');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const submitButton = document.getElementById('submit-btn');
const feedbackElement= document.getElementById('feedback');
const scoreElement = document.getElementById('score');
const toLoadquestion = document.getElementById('question')

let currentQuestionIndex = 0;
let score = 0;

const quizQuestions = [
    {
        question: "What is the capital of India?",
        options: ["Delhi", "Mumbai", "Bhubaneswar", "Dehradun"],
        correctAnswer: "Delhi"
    },
    {
        question: "What is the capital of Andhra Pradesh?",
        options: ["Vijayawada", "Amaravati", "Visakhapatnam", "Nellore"],
        correctAnswer: "Amaravati"
    },
    {
        question: "What is the capital of Telangana?",
        options: ["Hyderabad", "Khammam", "Suryapet", "Mahbubnagar"],
        correctAnswer: "Hyderabad"
    },
    {
        question: "What is the capital of Karnataka?",
        options: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
        correctAnswer: "Bengaluru"
    },
    {
        question: "What is the capital of Tamil Nadu?",
        options: ["Chennai", "Coimbatore", "Madurai", "Salem"],
        correctAnswer: "Chennai"
    },
    {
        question: "What is the capital of Maharashtra?",
        options: ["Mumbai", "Pune", "Nagpur", "Nashik"],
        correctAnswer: "Mumbai"
    },
    {
        question: "What is the capital of West Bengal?",
        options: ["Kolkata", "Darjeeling", "Siliguri", "Howrah"],
        correctAnswer: "Kolkata"
    },
    {
        question: "What is the capital of Gujarat?",
        options: ["Gandhinagar", "Ahmedabad", "Surat", "Vadodara"],
        correctAnswer: "Gandhinagar"
    },
    {
        question: "What is the capital of Rajasthan?",
        options: ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
        correctAnswer: "Jaipur"
    },
    {
        question: "What is the capital of Punjab?",
        options: ["Chandigarh", "Amritsar", "Ludhiana", "Patiala"],
        correctAnswer: "Chandigarh"
    },
    {
        question: "What is the capital of Haryana?",
        options: ["Chandigarh", "Faridabad", "Gurugram", "Panipat"],
        correctAnswer: "Chandigarh"
    },
    {
        question: "What is the capital of Bihar?",
        options: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur"],
        correctAnswer: "Patna"
    },
    {
        question: "What is the capital of Odisha?",
        options: ["Bhubaneswar", "Cuttack", "Rourkela", "Puri"],
        correctAnswer: "Bhubaneswar"
    }
]

toLoadquestion.addEventListener('click', ()=>loadQuestions());


function loadQuestions()
{
    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    optionsContainer.innerHTML = "";
    currentQuestion.options.forEach((option, index)=>{
        const optionButton = document.createElement('button');
        optionButton.textContent = option;
        optionButton.onclick = ()=>{
            selectAnswer(option,currentQuestion.correctAnswer);
           
        }
        optionsContainer.appendChild(optionButton);
    })
   
        
}

function selectAnswer(selectedOption, correctAnswer)
{

    if (selectedOption === correctAnswer)
    {
        score++;
        feedbackElement.textContent = "Correct Answer";
    }
    else{
        feedbackElement.textContent = `Incorrect answer the answer is ${correctAnswer}`;
    }
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length)
    {
        loadQuestions();
    }
    else{
        endQuiz();

    }



}


function endQuiz()
{
        quizContainer.innerHTML = "<h1>Quiz Completed</h1>";
        scoreElement.textContent = `Final Score: ${score} out of ${quizQuestions.length}`;

}
 

function submitAnswer()
{
    const selectedOption = document.querySelector('input[name = "opiton:checked"');
    if (selectedOption)
    {
        selectAnswer(selectedOption.value)
    }
}

function relodquiz()
{
    location.reload();
}