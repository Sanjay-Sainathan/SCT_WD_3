const quizData = [
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
    question: "Which movie won the Filmfare Award for Best Film in 2023?",
    options: ["Brahmāstra", "Gangubai Kathiawadi", "Bhool Bhulaiyaa 2", "Darlings"],
    answer: "Gangubai Kathiawadi"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
    question: "Who played the lead role in the movie 'Animal' (2023)?",
    options: ["Ranveer Singh", "Ranbir Kapoor", "Shahid Kapoor", "Vicky Kaushal"],
    answer: "Ranbir Kapoor"
  },
  {
    type: "multi",
    image: "https://images.unsplash.com/photo-1507924538820-ede94a04019d",
    question: "Which movies star Ranbir Kapoor?",
    options: ["Sanju", "Barfi", "War", "Yeh Jawaani Hai Deewani"],
    answer: ["Sanju", "Barfi", "Yeh Jawaani Hai Deewani"]
  },
  {
    type: "fill",
    image: "https://images.unsplash.com/photo-1512070679279-8988d32161be",
    question: "Complete the movie title: Yeh Jawaani Hai ____",
    answer: "Deewani"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
    question: "Which OTT platform released the series 'Sacred Games'?",
    options: ["Amazon Prime", "Netflix", "Hotstar", "SonyLIV"],
    answer: "Netflix"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1497032205916-ac775f0649ae",
    question: "Who composed the music for the movie 'Rockstar'?",
    options: ["Pritam", "A.R. Rahman", "Amit Trivedi", "Anu Malik"],
    answer: "A.R. Rahman"
  },
  {
    type: "multi",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728",
    question: "Which songs are sung by Arijit Singh?",
    options: ["Tum Hi Ho", "Kesariya", "Chaiyya Chaiyya", "Raabta"],
    answer: ["Tum Hi Ho", "Kesariya", "Raabta"]
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    question: "Which movie popularized the dialogue 'How’s the Josh?'",
    options: ["URI", "Shershaah", "Kesari", "Lakshya"],
    answer: "URI"
  },
  {
    type: "fill",
    image: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc",
    question: "Fill in the blank: Zindagi Na Milegi ____",
    answer: "Dobara"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
    question: "Which actress made her Bollywood debut with 'Student of the Year'?",
    options: ["Alia Bhatt", "Kriti Sanon", "Kiara Advani", "Ananya Panday"],
    answer: "Alia Bhatt"
  },
  {
    type: "multi",
    image: "https://images.unsplash.com/photo-1507924538820-ede94a04019d",
    question: "Which are sports-based Bollywood movies?",
    options: ["Dangal", "Chak De India", "Gold", "Bajrangi Bhaijaan"],
    answer: ["Dangal", "Chak De India", "Gold"]
  },
  {
    type: "fill",
    image: "https://images.unsplash.com/photo-1512070679279-8988d32161be",
    question: "Complete the dialogue: Pushpa naam sunke ____ nahi jhukega",
    answer: "flower"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    question: "Which movie won an Oscar in 2023 for Best Original Song?",
    options: ["Lagaan", "RRR", "Slumdog Millionaire", "Dangal"],
    answer: "RRR"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1497032205916-ac775f0649ae",
    question: "Who directed the movie 'Andhadhun'?",
    options: ["Anurag Kashyap", "Sriram Raghavan", "Imtiaz Ali", "Zoya Akhtar"],
    answer: "Sriram Raghavan"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
    question: "Which movie is based on the life of Captain Vikram Batra?",
    options: ["URI", "Shershaah", "Kesari", "Lakshya"],
    answer: "Shershaah"
  },
  {
    type: "fill",
    image: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc",
    question: "Complete the song line: Apna ____ Aayega",
    answer: "Time"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728",
    question: "Which actor starred in 'Bajrangi Bhaijaan'?",
    options: ["Aamir Khan", "Salman Khan", "Akshay Kumar", "Ajay Devgn"],
    answer: "Salman Khan"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
    question: "Which movie is based on chess champion Viswanathan Anand?",
    options: ["Shatranj Ke Khiladi", "Saala Khadoos", "Chak De India", "None of these"],
    answer: "None of these"
  },
  {
    type: "fill",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    question: "Fill in the blank: Kabir Singh was directed by ____ Reddy.",
    answer: "Sandeep"
  },
  {
    type: "single",
    image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
    question: "Which movie introduced the song 'Kesariya'?",
    options: ["Brahmāstra", "Kalank", "Rocky Aur Rani", "Ae Dil Hai Mushkil"],
    answer: "Brahmāstra"
  }
];

let current = 0;
let score = 0;

const quiz = document.getElementById("quiz");
const img = document.getElementById("quizImage");
const progress = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  const q = quizData[current];
  img.src = q.image;
  progress.innerText = `Question ${current + 1} of ${quizData.length}`;

  let html = `<div class="question">${q.question}</div><div class="options">`;

  if (q.type === "single") {
    q.options.forEach(opt => {
      html += `<label><input type="radio" name="answer" value="${opt}"> ${opt}</label>`;
    });
  }

  if (q.type === "multi") {
    q.options.forEach(opt => {
      html += `<label><input type="checkbox" value="${opt}"> ${opt}</label>`;
    });
  }

  if (q.type === "fill") {
    html += `<input type="text" id="fillAnswer" placeholder="Type your answer...">`;
  }

  html += "</div>";
  quiz.innerHTML = html;
}

nextBtn.onclick = () => {
  const q = quizData[current];
  let correct = false;

  if (q.type === "single") {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected && selected.value === q.answer) correct = true;
  }

  if (q.type === "multi") {
    const checked = [...document.querySelectorAll('input[type="checkbox"]:checked')]
      .map(cb => cb.value);
    correct = checked.length === q.answer.length &&
              checked.every(v => q.answer.includes(v));
  }

  if (q.type === "fill") {
    const val = document.getElementById("fillAnswer").value.trim();
    if (val.toLowerCase() === q.answer.toLowerCase()) correct = true;
  }

  if (correct) score++;

  current++;
  if (current < quizData.length) {
    loadQuestion();
  } else {
    quiz.innerHTML = `
      <div class="result">
        🎉 Quiz Completed!<br><br>
        Your Score: <strong>${score} / ${quizData.length}</strong>
      </div>`;
    nextBtn.innerText = "Restart Quiz";
    nextBtn.onclick = () => location.reload();
  }
};

loadQuestion();
