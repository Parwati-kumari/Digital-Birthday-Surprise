// Select main elements
const cards = document.querySelectorAll(".card");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const lightBtn = document.getElementById("light-btn");
const decorBtn = document.getElementById("decor-btn");
const balloonBtn = document.getElementById("balloon-btn");
const musicBtn = document.getElementById("music-btn");
const song = document.getElementById("birthday-song");
const body = document.body;
const decorImg = document.getElementById("decor-img");
const specialMsg = document.getElementById("spcial-msg");

// === Show specific card ===
function showCard(index) {
  cards.forEach((c) => (c.style.display = "none"));
  if (cards[index]) cards[index].style.display = "block";
}

// === Step 1: Greeting sequence ===
function startSequence() {
  showCard(0);
  setTimeout(() => showCard(1), 2000);
  setTimeout(() => showCard(2), 4000);
  setTimeout(() => showCard(3), 7000);
}
startSequence();

// === Step 2: Yes / No ===
yesBtn.addEventListener("click", () => {
  showCard(4);
  setTimeout(() => showCard(5), 2000);
});
noBtn.addEventListener("click", () => alert("Aree come on! Don’t say no 😅"));

// === Step 3: Light On ===
lightBtn.addEventListener("click", () => {
  body.style.backgroundColor = "pink";
  showCard(6);
});

// === Step 4: Decoration ===
decorBtn.addEventListener("click", () => {
  decorImg.style.display = "block";
  for (let i = 0; i < 25; i++) createHeart();
  setTimeout(() => showCard(7), 4000);
});

// === Step 5: Balloons ===
balloonBtn.addEventListener("click", () => {
  for (let i = 0; i < 20; i++) {
    const balloon = document.createElement("div");
    balloon.style.position = "fixed";
    balloon.style.bottom = "0";
    balloon.style.left = Math.random() * window.innerWidth + "px";
    balloon.style.width = "20px";
    balloon.style.height = "30px";
    balloon.style.borderRadius = "50%";
    balloon.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
    balloon.style.animation = `flyUp ${Math.random() * 3 + 3}s linear forwards`;
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 6000);
  }
  setTimeout(() => showCard(8), 2000);
});

// === Step 6: Music + Cake + Final Message ===
musicBtn.addEventListener("click", () => {
  song.play();
  showCard(9); // show cake

  // Hide decoration image
  setTimeout(() => {
    decorImg.style.display = "none";
  }, 4000);

  // Show message card
  setTimeout(() => {
    song.pause();
    song.currentTime = 0;
    showCard(10); // “Well, I have a message for you 💌”
  }, 7000);

  // Show final white message
  setTimeout(() => {
    showCard(11);
  }, 10000);
});

// === Floating 💗 hearts background ===
function createHeart() {
  const heart = document.createElement("div");
  heart.textContent = "💗";
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}

// Keep 💗 hearts floating forever
setInterval(createHeart, 600);
