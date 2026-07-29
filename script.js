// Petite animation "machine à écrire" dans le terminal de la hero section.
// Rejoue en boucle la séquence Git enseignée pendant le TP.

const commands = [
  { text: '$ git checkout -b feature/alice', pause: 700 },
  { text: '\n  Switched to a new branch \'feature/alice\'', pause: 500, dim: true },
  { text: '\n\n$ git add .', pause: 600 },
  { text: '\n$ git commit -m "Ajout de la section Contact"', pause: 700 },
  { text: '\n  [feature/alice 3a1f9c2] Ajout de la section Contact', pause: 500, dim: true },
  { text: '\n\n$ git push origin feature/alice', pause: 900 },
  { text: '\n  -> Pull Request prête : github.com/Mficius/tp-introduction-devops ✔', pause: 1600, dim: true },
];

const target = document.getElementById('typed-code');

async function typeLoop() {
  if (!target) return;

  target.textContent = '';

  for (const step of commands) {
    await typeText(step.text, 22);
    await sleep(step.pause);
  }

  await sleep(1200);
  typeLoop(); // recommence la démonstration
}

function typeText(text, speed) {
  return new Promise((resolve) => {
    let i = 0;
    const interval = setInterval(() => {
      target.textContent += text[i];
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Respecte les personnes qui préfèrent moins d'animations.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  if (target) {
    target.textContent = commands.map(c => c.text).join('');
  }
} else {
  typeLoop();
}
