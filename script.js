

alert("Hello...! 👋 Welcome to my Website — This project is made by me, inspired by Extra Cafe!");

let food = "";

while (!food) {
  food = prompt("Aaj aap khana me kya pasand karoge? 🍽️");

  if (!food) {
    alert("Bolo jaldi se yaar, kya khaoge? 😋");
  }
}


// const ding = new Audio("https://cdn.pixabay.com/audio/2022/03/15/audio_0fdbcf3c84.mp3");
// ding.volume = 0.6;
// ding.play();


console.log("User khana pasand:", food);


document.addEventListener("DOMContentLoaded", () => {
  const heading = document.createElement("h1");
  heading.innerHTML = `🍴 Top restaurants for <span style="color:#ff4e4e;">${food}</span> near by you`;
  heading.style.textAlign = "center";
  heading.style.marginTop = "40px";
  heading.style.color = "#fff";
  heading.style.fontFamily = "Poppins, sans-serif";
  document.body.prepend(heading);

  document.body.style.backgroundImage = `url('https://source.unsplash.com/1600x900/?${food},food')`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundAttachment = "fixed";
  document.body.style.backgroundPosition = "center";
  document.body.style.transition = "background 1s ease-in-out";
  document.body.style.color = "#fff";

  const overlay = document.createElement("div");
  overlay.style.position = "fixed";
  overlay.style.top = 0;
  overlay.style.left = 0;
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.backgroundColor = "rgba(0,0,0,0.4)";
  overlay.style.zIndex = "-1";
  document.body.appendChild(overlay);

  const cravingText = document.createElement("h3");
  cravingText.innerText = `Achha Aaj Apko: ${food} khana hai waise ${food} ka taste kafi Achha hota hai`;
  cravingText.style.textAlign = "center";
  cravingText.style.marginTop = "15px";
  cravingText.style.fontWeight = "500";
  cravingText.style.fontSize = "1.2rem";
  cravingText.style.fontFamily = "Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif";
  cravingText.style.color = "#f7f7f7f6";
  document.body.insertBefore(cravingText, heading.nextSibling);

  const scrollToTopBtn = document.createElement("button");
  scrollToTopBtn.innerText = "↑";
  Object.assign(scrollToTopBtn.style, {
    position: "fixed",
    bottom: "25px",
    right: "25px",
    backgroundColor: "#ff4e4e",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    padding: "12px 16px",
    fontSize: "18px",
    cursor: "pointer",
    display: "none",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    transition: "all 0.3s ease",
  });

  scrollToTopBtn.title = "Back to top";

  scrollToTopBtn.addEventListener("mouseenter", () => {
    scrollToTopBtn.style.backgroundColor = "#d32f2f";
    scrollToTopBtn.style.transform = "scale(1.1)";
  });
  scrollToTopBtn.addEventListener("mouseleave", () => {
    scrollToTopBtn.style.backgroundColor = "#ff4e4e";
    scrollToTopBtn.style.transform = "scale(1)";
  });

  document.body.appendChild(scrollToTopBtn);

  window.addEventListener("scroll", () => {
    scrollToTopBtn.style.display = window.scrollY > 150 ? "block" : "none";
  });

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});


