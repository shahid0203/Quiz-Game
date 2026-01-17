const ques = [
    {
        question: "Which is the only country in the world that is officially allowed to own the “Blue Diamond Impala” stamp?",
        answer: [
            {text: "United Kingdom", correct: false},
            {text: "South Africa", correct: false},
            {text: "Mauritius", correct: true},
            {text: "Australia", correct: false},
        ]
    },
    {
        question: "Who was the first woman to win a Nobel Prize in two different scientific fields?",
        answer: [
            {text: "Rosalind Franklin", correct: false},
            {text: "Marie Curie", correct: true},
            {text: "Dorothy Hodgkin", correct: false},
            {text: "Irene Joliot-Curie", correct: false},
        ]
    },
    {
        question: "Which planet has the fastest rotation speed in our solar system?",
        answer: [
            {text: "Jupiter", correct: true},
            {text: "Neptune", correct: false},
            {text: "Saturn", correct: false},
            {text: "Uranus", correct: false},
        ]
    },
    {
        question: "In which year did the Berlin Wall fall?",
        answer: [
            {text: "1985", correct: false},
            {text: "1987", correct: false},
            {text: "1991", correct: false},
            {text: "1989", correct: true},
        ]
    },
    {
        question: "Which Indian mathematician gave the world the concept of “zero” as a number?",
        answer: [
            {text: "Brahamagupta", correct: true},
            {text: "Bhaskara I", correct: false},
            {text: "Aryabhata", correct: false},
            {text: "Varahamihira", correct: false},
        ]
    },
    {
        question: "Which is the world’s deepest known point in the oceans??",
        answer: [
            {text: "Tonga Trench", correct: false},
            {text: "Mariana Trench", correct: true},
            {text: "Puerto Rico Trench", correct: false},
            {text: "Java Trench", correct: false},
        ]
    },
    {
        question: "Which is the first country to land a spacecraft on the far side of the Moon?",
        answer: [
            {text: "USA", correct: false},
            {text: "Russia", correct: false},
            {text: "China", correct: true},
            {text: "India", correct: false},
        ]
    },
    {
        question: "Who was the first woman to become the President of India?",
        answer: [
            {text: "Indira Gandhi", correct: false},
            {text: "Pratibha Patil", correct: true},
            {text: "Sarojini Naidu", correct: false},
            {text: "Sonia Gandhi", correct: false},
        ]
    },
    {
        question: "Which river is also known as the 'Dakshin Ganga' or 'Ganga of the South'?",
        answer: [
            {text: "Krishna", correct: false},
            {text: "Godavari", correct: true},
            {text: "Kaveri", correct: false},
            {text: "Mahanadi", correct: false},
        ]
    },
    {
        question: "Which is the largest state in India by area?",
        answer: [
            {text: "Uttar Pradesh", correct: false},
            {text: "Madhya Pradesh", correct: false},
            {text: "Maharashtra", correct: false},
            {text: "Rajasthan", correct: true},
        ]
    },

];
const quesElement = document.querySelector('#question');
const ansButtons = document.querySelector('#answer');
const nextButton = document.querySelector('#next-btn');

let currentQuesIndex = 0;
let score = 0;
function startQuiz(){
    currentQuesIndex = 0;
    score= 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion = ques[currentQuesIndex];
    let questionNo = currentQuesIndex + 1;
    quesElement.innerHTML = questionNo+". "+currentQuestion.question;

    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        ansButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectanswer);
    })
}
function selectanswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(ansButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}
function showScore(){
    resetState();
    quesElement.innerHTML = `You scored ${score} out of ${ques.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}
function handleNextButton(){
    currentQuesIndex++;
    if(currentQuesIndex < ques.length){
        showQuestion();
    }
    else{
        showScore();
    }
}
nextButton.addEventListener("click", () => {
    if(currentQuesIndex < ques.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
})
startQuiz();
function resetState(){
    nextButton.style.display = "none"
    while(ansButtons.firstChild){
        ansButtons.removeChild(ansButtons.firstChild);
    }
}