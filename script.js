// 1) زر رسالة الترحيب
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMsg = document.getElementById("welcomeMsg");

welcomeBtn.addEventListener("click", function () {
  welcomeMsg.textContent = "أهلاً وسهلاً بك في صفحتي البحثية! نتمنى لك قراءة ممتعة 🌟";
  welcomeMsg.classList.add("show");
});

// 2) تغيير لون الخلفية
const themeBtn = document.getElementById("themeBtn");
const colors = ["#f1f5f4", "#fdf3e7", "#eaf0fb", "#f6ecf7"];
let colorIndex = 0;

themeBtn.addEventListener("click", function () {
  colorIndex = (colorIndex + 1) % colors.length;
  document.body.style.background = colors[colorIndex];
});

// 3) إظهار / إخفاء الملخص
const toggleBtn = document.getElementById("toggleBtn");
const summary = document.getElementById("summary");

toggleBtn.addEventListener("click", function () {
  summary.style.display = summary.style.display === "none" ? "block" : "none";
});
