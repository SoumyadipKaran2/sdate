onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};




// floating emojis ❤️
const items = ["💖", "💕", "💘", "💝", "🌸", "❤️"];

document.getElementById("yesBtn").onclick = () => {
  const place = document.getElementById("place").value;
  const date = document.getElementById("date").value;

  if (!place || !date) {
    alert("Please fill everything 😢");
    return;
  }

  const to = "soumyadipkaran65@gmail.com";
  const subject = encodeURIComponent("Next Date Plan 💖");
  const body = encodeURIComponent(
    `Let's go to ${place} on ${date} 💕`
  );

  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
};

function createFloating() {
  const el = document.createElement("div");
  el.className = "float";
  el.textContent = items[Math.floor(Math.random() * items.length)];

  el.style.left = Math.random() * 100 + "vw";
  el.style.top = "-10vh";
  el.style.animationDuration = (Math.random() * 3 + 5) + "s";

  document.body.appendChild(el);

  setTimeout(() => el.remove(), 6000);
}

setInterval(createFloating, 200);