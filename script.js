$(document).ready(function () {

  const quizData = [
    {
      question: "1. What is the capital of India?",
      options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
      answer: 1
    },
    {
      question: "2. Which language runs in a browser?",
      options: ["Java", "C", "JavaScript", "Python"],
      answer: 2
    },
    {
      question: "3. HTML stands for?",
      options: ["Hyper Text Markup Language", "High Text ML", "Hyperlink Text ML", "None"],
      answer: 0
    },
    {
      question: "4. CSS is used for?",
      options: ["Structure", "Styling", "Logic", "Database"],
      answer: 1
    },
    {
      question: "5. Which is a frontend framework?",
      options: ["Node.js", "Django", "Bootstrap", "MySQL"],
      answer: 2
    },
    {
      question: "6. Which Planet is called red planet?",
      options: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: 0
    },
    {
      question: "7. Which company developed jQuery?",
      options: ["Microsoft", "Google", "jQuery Team", "Meta"],
      answer: 2
    },
    {
      question: "8. Which HTML tag creates a checkbox?",
      options: ["radio", "check", "input", "box"],
      answer: 2
    },
    {
      question: "9. Bootstrap is written in?",
      options: ["PHP", "Java", "HTML, CSS, JS", "Python"],
      answer: 2
    },
    {
      question: "10. Which is NOT a programming language?",
      options: ["Python", "HTML", "Java", "C++"],
      answer: 1
    },
    {
      question: "11. Who is known as the father of computers?",
      options: ["Charles Babbage", "Alan Turing", "John von Neumann", "Steve Jobs"],
      answer: 0
    },
    {
      question: "12. What does CSS stand for?",
      options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"],
      answer: 0 
    },
    {
      question: "13. Which of the following is NOT a JavaScript framework?",
      options: ["React", "Angular", "Vue", "Django"],
      answer: 3
    },
    {
      question: "14. What is the main purpose of using Git?",
      options: ["Version Control", "Database Management", "Web Hosting", "Code Compilation"],
      answer: 0
    },
    {
      question: "15. Which HTML attribute is used to define inline styles?",
      options: ["class", "style", "font", "styles"],
      answer: 1
    }
  ];
  quizData.forEach((q, index) => {
    let questionHTML = `
      <div class="mb-4">
        <h6>${q.question}</h6>
    `;
    q.options.forEach((option, i) => {
      questionHTML += `
        <div class="form-check">
          <input class="form-check-input" type="radio"
                 name="q${index}" value="${i}">
          <label class="form-check-label">
            ${option}
          </label>
        </div>
      `;
    });
    questionHTML += `</div>`;
    $("#quiz").append(questionHTML);
  });
  $("#quizForm").submit(function (e) {
    e.preventDefault();
    let score = 0;
    quizData.forEach((q, index) => {
      let selected = $(`input[name="q${index}"]:checked`).val();
      if (selected == q.answer) {
        score++;
      }
    });
    $("#result").html(`
      Your Scored: ${score} Out of ${quizData.length}
    `);
  });

});
