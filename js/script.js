const progressBar = document.getElementById('progressBar');
const copyButton = document.getElementById('copyLetter');
const letterText = document.getElementById('letterText');
const heartButton = document.getElementById('heartButton');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
});

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((element) => revealObserver.observe(element));

copyButton.addEventListener('click', async () => {
  const text = letterText.innerText.trim();

  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = 'Texto copiado ❤';
  } catch (error) {
    copyButton.textContent = 'No se pudo copiar';
  }

  setTimeout(() => {
    copyButton.textContent = 'Copiar texto';
  }, 1800);
});

function createHeartRain(amount = 34) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-rain';
    heart.textContent = ['❤', '💕', '💗', '💖'][Math.floor(Math.random() * 4)];
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${Math.random() * 18 + 18}px`;
    heart.style.animationDelay = `${Math.random() * 0.8}s`;
    heart.style.animationDuration = `${Math.random() * 1.5 + 2.5}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4300);
  }
}

heartButton.addEventListener('click', () => {
  createHeartRain();
  heartButton.textContent = 'Te amo muchísimo ❤';

  setTimeout(() => {
    heartButton.textContent = 'Toca aquí, mi amor ❤';
  }, 2300);
});

// Si alguna imagen no existe todavía, se oculta para que se vea el placeholder bonito.
document.querySelectorAll('img').forEach((img) => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const placeholder = img.parentElement.querySelector('.photo-empty');
    if (placeholder) placeholder.style.display = 'grid';
  });
});

const welcomeScreen = document.getElementById("welcomeScreen");
const startExperienceBtn = document.getElementById("startExperienceBtn");
const backgroundMusic = document.getElementById("backgroundMusic");

startExperienceBtn.addEventListener("click", async () => {
  welcomeScreen.classList.add("hidden");

  try {
    backgroundMusic.volume = 0.45;
    await backgroundMusic.play();
  } catch (error) {
    console.log("El navegador bloqueó la reproducción automática:", error);
  }
});