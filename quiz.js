// ===== မေးခွန်းများ (ယာယီ Data) =====
const quizData = [
  {
    question: "ဒီ Power Bank ရဲ့ စွမ်းရည် (Capacity) က ဘယ်လောက်လဲ?",
    options: ["10000mAh", "20000mAh", "30000mAh", "5000mAh"],
    answer: 1 // အညွှန်း 1 က "20000mAh" ကို ဆိုလိုတယ် (0 ကနေ စတယ်)
  },
  {
    question: "Power Bank ကို အပြည့်အားသွင်းရန် ဘယ်လောက်ကြာမလဲ?",
    options: ["၂ နာရီ", "၄ နာရီ", "၆.၉ နာရီ", "၁၀ နာရီ"],
    answer: 2
  },
  {
    question: "စက်ပစ္စည်း ဘယ်နှစ်လုံးကို တစ်ပြိုင်နက် အားသွင်းနိုင်သလဲ?",
    options: ["၁ လုံး", "၂ လုံး", "၃ လုံး", "၄ လုံး"],
    answer: 2
  },
  {
    question: "Low Current Mode ကို ဘယ်လိုဖွင့်ရမလဲ?",
    options: ["ခလုတ်ကို တစ်ချက်နှိပ်", "ခလုတ်ကို နှစ်ချက်နှိပ်", "ကြိုးကို ဆွဲထုတ်", "အားသွင်းကြိုးကို ပြောင်း"],
    answer: 1
  },
  {
    question: "ဒီ Power Bank ကို လေယာဉ်ပေါ် ယူသွားလို့ရလား?",
    options: ["လုံးဝ မရပါ", "လက်ဆွဲအိတ်နဲ့ ရပါတယ်", "အထူးခွင့်ပြုချက် လိုတယ်", "အခြေအနေပေါ်မူတည်တယ်"],
    answer: 1
  }
];

let currentQuestionIndex = 0;
let score = 0;

// ===== Quiz စတင်ခြင်း =====
function startQuiz() {
  document.getElementById('quizStartScreen').style.display = 'none';
  document.getElementById('quizQuestionScreen').style.display = 'block';
  
  document.getElementById('totalQuestions').innerText = quizData.length;
  document.getElementById('totalQuestionsNum').innerText = quizData.length;
  
  loadQuestion();
}

// ===== မေးခွန်း ပြသခြင်း =====
function loadQuestion() {
  const q = quizData[currentQuestionIndex];
  document.getElementById('currentQuestionNum').innerText = currentQuestionIndex + 1;
  document.getElementById('questionText').innerText = q.question;
  
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = ''; // အဟောင်းတွေ ရှင်းမယ်
  
  q.options.forEach((option, index) => {
    const label = document.createElement('label');
    label.className = 'option-label';
    label.innerHTML = `
      <input type="radio" name="quizOption" value="${index}">
      <span>${option}</span>
    `;
    optionsContainer.appendChild(label);
  });

  // နောက်ဆုံးမေးခွန်းဆိုရင် ခလုတ်စာသား ပြောင်းမယ်
  if (currentQuestionIndex === quizData.length - 1) {
    document.getElementById('nextBtn').innerText = 'အဖြေများ အတည်ပြုမည် ✅';
  } else {
    document.getElementById('nextBtn').innerText = 'နောက်တစ်ခု →';
  }
}

// ===== နောက်မေးခွန်းသို့ သွားခြင်း / အမှတ်တွက်ခြင်း =====
function nextQuestion() {
  const selectedOption = document.querySelector('input[name="quizOption"]:checked');
  
  if (!selectedOption) {
    alert("ကျေးဇူးပြု၍ အဖြေတစ်ခုကို ရွေးချယ်ပါ။");
    return;
  }

  // အမှတ်တွက်မယ်
  const selectedAnswer = parseInt(selectedOption.value);
  if (selectedAnswer === quizData[currentQuestionIndex].answer) {
    score++;
  }

  // နောက်မေးခွန်းရှိရင် ဆက်သွား၊ မရှိရင် ရလဒ်ပြ
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// ===== ရလဒ် ပြသခြင်း =====
function showResult() {
  document.getElementById('quizQuestionScreen').style.display = 'none';
  document.getElementById('quizResultScreen').style.display = 'block';

  const maxScore = quizData.length;
  document.getElementById('scoreDisplay').innerText = score;
  document.getElementById('maxScoreDisplay').innerText = maxScore;

  const percentage = (score / maxScore) * 100;
  const resultMsg = document.getElementById('resultMessage');

  if (percentage === 100) {
    resultMsg.innerText = "အရမ်းကောင်းပါတယ်! အကုန်မှန်ပါတယ်။ 🏆";
  } else if (percentage >= 60) {
    resultMsg.innerText = "ကောင်းပါတယ်! အောင်မြင်ပါတယ်။ 👍";
  } else {
    resultMsg.innerText = "ထပ်ကြိုးစားပါဦး။ သင်ခန်းစာတွေကို ပြန်လေ့လာကြည့်ပါ။ 📚";
  }
}