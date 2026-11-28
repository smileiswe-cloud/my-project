// ===== Supabase ချိတ်ဆက်မှု =====
const SUPABASE_URL = 'https://anftjyxivzazgnfgaxeq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Slr3b04cW_kRq3w8cjImJg_fSB4MHcL';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let quizData = [];
let currentQuestionIndex = 0;
let score = 0;
let currentLessonId = 1; // Default

// ===== Quiz စတင်ခြင်း =====
async function startQuiz() {
  document.getElementById('quizStartScreen').style.display = 'none';
  
  // URL ကနေ သင်ခန်းစာ ID ယူမယ်
  const urlParams = new URLSearchParams(window.location.search);
  currentLessonId = urlParams.get('id') || 1;

  // Database ကနေ မေးခွန်းတွေ ဆွဲထုတ်မယ်
  const { data: questions, error } = await supabaseClient
    .from('questions')
    .select('*')
    .eq('lesson_id', currentLessonId);

  if (error || questions.length === 0) {
    alert("ဒီသင်ခန်းစာအတွက် မေးခွန်း မရှိသေးပါ။");
    window.location.href = `lesson.html?id=${currentLessonId}`;
    return;
  }

  // Database က Data ကို ကျွန်တော်တို့ Code နဲ့ ကိုက်ညီအောင် ပြောင်းမယ်
  quizData = questions.map(q => ({
    question: q.question_text,
    options: [q.option_a, q.option_b, q.option_c, q.option_d],
    // A=0, B=1, C=2, D=3
    answer: q.correct_answer === 'A' ? 0 : q.correct_answer === 'B' ? 1 : q.correct_answer === 'C' ? 2 : 3
  }));

  document.getElementById('quizQuestionScreen').style.display = 'block';
  document.getElementById('totalQuestions').innerText = quizData.length;
  document.getElementById('totalQuestionsNum').innerText = quizData.length;
  
  currentQuestionIndex = 0;
  score = 0;
  loadQuestion();
}

// ===== မေးခွန်း ပြသခြင်း =====
function loadQuestion() {
  const q = quizData[currentQuestionIndex];
  document.getElementById('currentQuestionNum').innerText = currentQuestionIndex + 1;
  document.getElementById('questionText').innerText = q.question;
  
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = ''; 
  
  q.options.forEach((option, index) => {
    // ရွေးချယ်စရာ ကွက်လပ်ဖြစ်နေရင် မပြပါနဲ့
    if(!option) return; 

    const label = document.createElement('label');
    label.className = 'option-label';
    // A, B, C, D စာလုံးလေးတွေ ပြဖို့
    const prefix = String.fromCharCode(65 + index); 
    label.innerHTML = `
      <input type="radio" name="quizOption" value="${index}">
      <span><b>${prefix}.</b> ${option}</span>
    `;
    optionsContainer.appendChild(label);
  });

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

  const selectedAnswer = parseInt(selectedOption.value);
  if (selectedAnswer === quizData[currentQuestionIndex].answer) {
    score++;
  }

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
    resultMsg.innerText = "အရမ်းကောင်းပါတယ်! အကုန်မှန် ပါတယ်။ 🏆";
  } else if (percentage >= 60) {
    resultMsg.innerText = "ကောင်းပါတယ်! အောင်မြင်ပါတယ်။ 👍";
  } else {
    resultMsg.innerText = "ထပ်ကြိုးစားပါဦး။ သင်ခန်းစာတွေကို ပြန်လေ့လာကြည့်ပါ။ 📚";
  }
}