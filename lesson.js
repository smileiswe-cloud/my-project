// ===== Lesson Data (index.html ထဲက data တွေနဲ့ ကိုက်ညီအောင်) =====
const lessonData = {
  1: {
    title: "1. ထုတ်ကုန်အားသာချက်",
    image: "images/lesson1.jpg",
    desc: "Xiaomi Power Bank 20000mAh 22.5W သည် စွမ်းရည်ကြီးမားပြီး နေ့စဉ်သုံး စက်ပစ္စည်းများအတွက် အားသွင်းရန် အထူးသင့်လျော်ပါသည်။",
    points: [
      "20000mAh စွမ်းရည်ကြီးမားခြင်း (iPhone ကို ၄ ကြိမ်ခန့် အားသွင်းနိုင်သည်)",
      "22.5W အမြန်အားသွင်းမှုစနစ် (၃၀ မိနစ်အတွင်း iPhone 53% အထိ အားသွင်းနိုင်သည်)",
      "စက်ပစ္စည်း ၃ လုံးကို တစ်ပြိုင်နက်တည်း အားသွင်းနိုင်ခြင်း"
    ]
  },
  2: {
    title: "2. အသုံးပြုနည်း",
    image: "images/lesson2.jpg",
    desc: "အသုံးပြုရလွယ်ကူပြီး ခလုတ်နှိပ်ရန် မလိုအပ်ဘဲ ကြိုးချိတ်ဆက်ရုံဖြင့် အလိုအလျောက် အားသွင်းပေးပါသည်။",
    points: [
      "အားသွင်းလိုသော စက်ပစ္စည်းကို USB-A သို့မဟုတ် Type-C ပေါက်တွင် ချိတ်ဆက်ပါ",
      "ဘက်ထရီကျန်ရှိမှုကို စစ်ဆေးရန် ခလုတ်ကို တစ်ချက်နှိပ်ပါ",
      "Bluetooth နားကြပ်ကဲ့သို့ စက်ငယ်များအတွက် ခလုတ်ကို နှစ်ချက်နှိပ်ပြီး Low Current Mode သုံးပါ"
    ]
  },
  3: {
    title: "3. ဘက်ထရီနှင့် အားသွင်းအချိန်",
    image: "images/lesson3.jpg",
    desc: "ဘက်ထရီစွမ်းအင်နှင့် အားသွင်းချိန်များကို သိရှိထားခြင်းဖြင့် ပိုမိုထိရောက်စွာ အသုံးပြုနိုင်ပါသည်။",
    points: [
      "Power Bank ကို အပြည့်အားသွင်းရန် 33W QC Charger ဖြင့် ၆.၉ နာရီ ကြာမြင့်မည်",
      "မိုဘိုင်းဖုန်းအား ၃၀ မိနစ်အားသွင်းပါက ၅၃% ခန့် ရရှိမည်",
      "စက်ပစ္စည်း ၃ လုံး တစ်ပြိုင်နက်အားသွင်းပါက အားသွင်းနှုန်း နည်းနည်း နှေးသွားနိုင်သည်"
    ]
  },
  4: {
    title: "4. သတိပြုရန်",
    image: "images/lesson4.jpg",
    desc: "ဘေးကင်းစွာ အသုံးပြုနိုင်ရန် အောက်ပါအချက်များကို သတိပြုပါ။",
    points: [
      "လေယာဉ်ပေါ်တွင် လက်ဆွဲအိတ်ဖြင့် ယူဆောင်နိုင်သည် (74Wh ဖြစ်သောကြောင့်)",
      "အမြန်အားသွင်းရန် 3A အထက် အမြန်အားသွင်းကြိုးကို အသုံးပြုပါ",
      "ရေစိုခံမဟုတ်သောကြောင့် ရေနှင့် ထိတွေ့ခြင်းမှ ရှောင်ကြဉ်ပါ"
    ]
  },
  5: {
    title: "5. FAQ / မေးခွန်း-အဖြေ",
    image: "images/lesson5.jpg",
    desc: "သင်တန်းသားများ အမေးများသော မေးခွန်းများနှင့် အဖြေများ။",
    points: [
      "Q: အားသွင်းမနေဘဲ ဘာကြောင့် ပူနေတာလဲ? - A: အားသွင်းနေစဉ် အနည်းငယ်ပူခြင်းမှာ ပုံမှန်ဖြစ်သည်။",
      "Q: ဘယ်လိုအားသွင်းကြိုးမျိုး သုံးသင့်လဲ? - A: စက်မူရင်း ပါလာသော ကြိုးကို ဦးစားပေးသုံးပါ။",
      "Q: ဘက်ထရီ သက်တမ်း ဘယ်လောက်ခံသလဲ? - A: ပုံမှန်အသုံးပြုပါက ၂ နှစ်မှ ၃ နှစ်အထိ ခံနိုင်သည်။"
    ]
  }
};

// ===== URL ကနေ ID ယူပြီး Data ပြမယ် =====
const urlParams = new URLSearchParams(window.location.search);
const lessonId = urlParams.get('id') || 1; // ID မပါရင် 1 ကို ယူမယ်
const currentLesson = lessonData[lessonId];

if (currentLesson) {
  document.getElementById('lessonTitle').innerText = currentLesson.title;
  document.getElementById('lessonDesc').innerText = currentLesson.desc;
  document.getElementById('lessonImage').src = currentLesson.image;

  const pointsList = document.getElementById('lessonPoints');
  currentLesson.points.forEach(point => {
    const li = document.createElement('li');
    li.innerText = point;
    pointsList.appendChild(li);
  });

  // Quiz ခလုတ်ရဲ့ Link ကို ပြောင်းမယ်
  const quizBtn = document.querySelector('.quiz-action a');
  if (quizBtn) quizBtn.href = `quiz.html?id=${lessonId}`;
} else {
  document.getElementById('lessonTitle').innerText = "သင်ခန်းစာ ရှာမတွေ့ပါ";
}

// ===== မေးခွန်းပို့ခြင်း (ယာယီ) =====
function submitQuestion() {
  const input = document.getElementById('askInput');
  if (input.value.trim() === "") {
    alert("ကျေးဇူးပြု၍ မေးခွန်း အရင်ရိုက်ထည့်ပါ။");
    return;
  }
  
  // ယာယီ - Database မရှိသေးလို့ alert ပဲပြတယ်
  alert("မေးခွန်းပို့ပြီးပါပြီ! (Database မချိတ်ရသေးလို့ သိမ်းမထားပါဘူး)");
  input.value = "";
}