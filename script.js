document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});


const observerOptions = { threshold: 0.2 };
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      if(entry.target.classList.contains('skill-card')){
        const bar = entry.target.querySelector('.progress-bar');
        const value = entry.target.getAttribute('data-progress');
        bar.style.width = value;
      }
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in, .skill-card, .project-card').forEach(el => observer.observe(el));

// Hero typing animation
const typingText = ["Front-End Developer", "Data Analyst", "Web Developer"];
let index = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing-text");

function type() {
  if(index >= typingText.length) index = 0;
  const currentText = typingText[index];
  if(charIndex < currentText.length){
    typingElement.textContent += currentText.charAt(charIndex);
    charIndex++;
    setTimeout(type, 150);
  } else {
    setTimeout(() => {
      deleteText();
    }, 1500);
  }
}

function deleteText() {
  const currentText = typingText[index];
  if(charIndex > 0){
    typingElement.textContent = currentText.substring(0,charIndex-1);
    charIndex--;
    setTimeout(deleteText, 100);
  } else {
    index++;
    type();
  }
}

document.addEventListener("DOMContentLoaded", type);