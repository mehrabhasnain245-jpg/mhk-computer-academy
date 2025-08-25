// Apply course -> WhatsApp redirect
function applyCourse(course) {
  let phone = "01304564988";
  let message = `Hello, I want to apply for ${course}`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
}

// Certificate Apply
function applyCertificate(e) {
  e.preventDefault();
  alert("Your certificate application has been submitted! We will contact you via Email/WhatsApp.");
  window.open("mailto:mahrabkhokon245199@gmail.com?subject=Certificate Application");
}

// Quiz data
let questions = [
  {q: "Computer full form?", a:"Common Operating Machine Purposely Used for Technical and Educational Research"},
  {q: "Binary of 2?", a:"10"},
  {q: "MS Word is a?", a:"Word Processor"}
];

function loadQuiz() {
  let quizBox = document.getElementById("quizBox");
  if(!quizBox) return;
  questions.forEach((item,i)=>{
    quizBox.innerHTML += `<p>${i+1}. ${item.q}</p><input type='text' id='ans${i}'><br>`;
  });
}
window.onload = loadQuiz;

function submitQuiz() {
  let score = 0;
  questions.forEach((item,i)=>{
    let ans = document.getElementById(`ans${i}`).value.trim();
    if(ans.toLowerCase() === item.a.toLowerCase()) score++;
  });
  if(score >= 2) document.getElementById("result").innerText = "🎉 Congratulations! You Passed.";
  else document.getElementById("result").innerText = "❌ Try Again!";
}

// Dummy Auth
function registerUser(e){e.preventDefault(); alert("Registered Successfully! Now login.");}
function loginUser(e){e.preventDefault(); alert("Login Successful!");}
