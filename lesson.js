// ===== Supabase ချိတ်ဆက်မှု =====
const SUPABASE_URL = 'https://anftjyxivzazgnfgaxeq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Slr3b04cW_kRq3w8cjImJg_fSB4MHcL';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ===== သင်ခန်းစာ အသေးစိတ် ဆွဲထုတ်ခြင်း =====
async function fetchLessonDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const lessonId = urlParams.get('id') || 1; // URL ကနေ ID ယူမယ်

  // Database ကနေ သက်ဆိုင်ရာ Lesson ကို ရှာယူမယ်
  const { data: lesson, error } = await supabaseClient
    .from('lessons')
    .select('*')
    .eq('id', lessonId)
    .single(); // တစ်ခုတည်း ယူမယ်

  if (error) {
    console.error("Data ယူရာတွင် အမှားရှိသည် -", error);
    document.getElementById('lessonTitle').innerText = "သင်ခန်းစာ ရှာမတွေ့ပါ";
    return;
  }

  // ရလာတဲ့ Data တွေကို HTML မှာ ပြမယ်
  document.getElementById('lessonTitle').innerText = `${lesson.id}. ${lesson.title}`;
  document.getElementById('lessonDesc').innerText = lesson.description || 'အကြောင်းအရာ မရှိသေးပါ။';
  
  // ပုံကို ပြမယ် (ပုံမရှိရင် Placeholder)
  const imgUrl = lesson.image_url ? lesson.image_url : 'https://via.placeholder.com/800x400?text=Lesson+Image';
  document.getElementById('lessonImage').src = imgUrl;

  // Quiz ခလုတ်ရဲ့ Link ကို ပြောင်းမယ်
  const quizBtn = document.querySelector('.quiz-action a');
  if (quizBtn) quizBtn.href = `quiz.html?id=${lesson.id}`;
}

// စတင် Run မယ်
fetchLessonDetail();

// ===== မေးခွန်းပို့ခြင်း (ယာယီ) =====
function submitQuestion() {
  const input = document.getElementById('askInput');
  if (input.value.trim() === "") {
    alert("ကျေးဇူးပြု၍ မေးခွန်း အရင်ရိုက်ထည့်ပါ။");
    return;
  }
  alert("မေးခွန်းပို့ပြီးပါပြီ! (Database မချိတ်ရသေးလို့ သိမ်းမထားပါဘူး)");
  input.value = "";
}