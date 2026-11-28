// ===== ၁။ Supabase ချိတ်ဆက်မှု =====
const SUPABASE_URL = 'https://anftjyxivzazgnfgaxeq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Slr3b04cW_kRq3w8cjImJg_fSB4MHcL';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ===== ၂။ Database မှ Lesson များကို ဆွဲထုတ်ပြသခြင်း =====
async function fetchLessons() {
  const grid = document.getElementById("lessonGrid");
  if (!grid) return; // တခြားစာမျက်နှာမှာ ဆိုရင် ကျော်သွားမယ်

  // Supabase Database ထဲကနေ Data တွေ လှမ်းယူမယ်
  const { data: lessons, error } = await supabaseClient
    .from('lessons')
    .select('*')
    .order('id', { ascending: true }); // ID အစဉ်လိုက် ပြမယ်

  if (error) {
    console.error("Data ယူရာတွင် အမှားရှိသည် -", error);
    return;
  }

  // Data မရှိသေးရင် စာသားပြမယ်
  if (lessons.length === 0) {
    grid.innerHTML = "<p style='text-align:center; width:100%;'>သင်ခန်းစာ မရှိသေးပါ။ Supabase ထဲမှာ Data ထည့်ပါဦး။</p>";
    return;
  }

  // ရလာတဲ့ Data တွေကို ကတ်လေးတွေ အဖြစ် ပြမယ်
  lessons.forEach(lesson => {
    const card = document.createElement("div");
    card.className = "lesson-card";
    card.onclick = () => { window.location.href = `lesson.html?id=${lesson.id}`; };

    // ပုံမရှိရင် Placeholder ပြမယ်
    const imageUrl = lesson.image_url ? lesson.image_url : 'https://via.placeholder.com/400x160?text=Lesson';

    card.innerHTML = `
      <img src="${imageUrl}" alt="${lesson.title}" onerror="this.src='https://via.placeholder.com/400x160?text=Lesson'">
      <div class="lesson-card-body">
        <h3>${lesson.id}. ${lesson.title}</h3>
        <p>${lesson.description || ''}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

// စတင် Run မယ်
fetchLessons();