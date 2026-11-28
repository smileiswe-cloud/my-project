// ===== ယာယီ Lesson Data =====
const lessons = [
  {
    id: 1,
    title: "ထုတ်ကုန်အားသာချက်",
    desc: "20000mAh, 22.5W အမြန်အားသွင်း",
    image: "images/lesson1.jpg"
  },
  {
    id: 2,
    title: "အသုံးပြုနည်း",
    desc: "ကြိုးချိတ်ဆက်ခြင်း၊ အားသွင်းခြင်း",
    image: "images/lesson2.jpg"
  },
  {
    id: 3,
    title: "ဘက်ထရီနှင့် အားသွင်းအချိန်",
    desc: "6.9 နာရီ၊ iPhone 53%",
    image: "images/lesson3.jpg"
  },
  {
    id: 4,
    title: "သတိပြုရန်",
    desc: "လေယာဉ်စီးခွင့်၊ ကြိုးရွေးချယ်မှု",
    image: "images/lesson4.jpg"
  },
  {
    id: 5,
    title: "FAQ / မေးခွန်း-အဖြေ",
    desc: "အမေးများသော မေးခွန်းများ",
    image: "images/lesson5.jpg"
  }
];

// ===== Lesson Cards ထုတ်ပြခြင်း =====
function renderLessons() {
  const grid = document.getElementById("lessonGrid");

  lessons.forEach(lesson => {
    const card = document.createElement("div");
    card.className = "lesson-card";
    card.onclick = () => {
      window.location.href = `lesson.html?id=${lesson.id}`;
    };

    card.innerHTML = `
      <img src="${lesson.image}" alt="${lesson.title}"
           onerror="this.src='https://via.placeholder.com/400x160?text=Lesson'">
      <div class="lesson-card-body">
        <h3>${lesson.id}. ${lesson.title}</h3>
        <p>${lesson.desc}</p>
      </div>
    `;

    grid.appendChild(card);
  });
}

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== စတင် =====
renderLessons();