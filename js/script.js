// Animated typing roles
const roles = ["Aspiring AI Engineer", "Video Editor", "Creative Technologist",
               "Movie Nerd", "Makeup Enthusiast", "Vibe Coder"];
const typed = document.getElementById("typed");
let role = 0, letter = 0, deleting = false;

function type() {
  const word = roles[role];
  typed.textContent = word.slice(0, letter);
  if (!deleting && letter < word.length) { letter++; setTimeout(type, 75); }
  else if (!deleting) { deleting = true; setTimeout(type, 1500); }
  else if (letter > 0) { letter--; setTimeout(type, 38); }
  else { deleting = false; role = (role + 1) % roles.length; setTimeout(type, 350); }
}
type();

// Reveal sections on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));