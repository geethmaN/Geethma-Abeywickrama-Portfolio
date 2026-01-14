// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
});

// Smooth scroll + close nav on click
const links = document.querySelectorAll(".nav-links a");
links.forEach(link => {
  link.addEventListener("click", function(e){
    e.preventDefault();
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
    document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});

// Fade-in animation on scroll
const faders = document.querySelectorAll('.fade-in');
const appearOnScroll = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      appearOnScroll.unobserve(entry.target);
    }
  });
},{threshold:0.2});

faders.forEach(fade => appearOnScroll.observe(fade));

// Rotating hero text effect
const words = document.querySelectorAll(".change-text .word");
let currentWordIndex = 0;
const maxWordIndex = words.length - 1;

words.forEach(word => {
  let letters = word.textContent.split("");
  word.innerHTML = letters.map(letter => `<span class="letter">${letter}</span>`).join("");
});
words.forEach((word, i) => { if(i !== 0) word.style.opacity = "0"; });

function changeText() {
  const currentWord = words[currentWordIndex];
  const nextWordIndex = currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1;
  const nextWord = words[nextWordIndex];

  Array.from(currentWord.children).forEach((letter, i) => {
    setTimeout(() => { letter.className = "letter out"; }, i * 80);
  });

  nextWord.style.opacity = "1";
  Array.from(nextWord.children).forEach((letter, i) => {
    letter.className = "letter behind";
    setTimeout(() => { letter.className = "letter in"; }, 340 + i * 80);
  });

  currentWordIndex = nextWordIndex;
}
setInterval(changeText, 3000);

// Highlight nav links on scroll
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 80;
  sections.forEach(section => {
    if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight){
      links.forEach(link => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-links a[href="#${section.id}"]`);
      if(activeLink) activeLink.classList.add("active");
    }
  });
});

// Contact form alert
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent successfully! (EmailJS integration coming soon)");
});
