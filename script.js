function yes() {
  alert("💖 Anh biết mà! Cảm ơn em vì đã đến bên anh 💖");
}

function no() {
  alert("😳 Anh sẽ đợi câu trả lời của em nha!");
}

/* Tạo tim bay */
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}, 300);
function startLove() {
  document.getElementById("startScreen").style.display = "none";
  document.getElementById("loveBox").classList.remove("hidden");

  // Bắt đầu tim bay khi mở lời tỏ tình
  setInterval(createHeart, 300);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

function yes() {
  alert("💖 Anh biết mà! Cảm ơn em vì đã đến bên anh 💖");
}

function no() {
  alert("😳 Anh sẽ đợi câu trả lời của em nha!");
}
