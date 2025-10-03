// Smooth Scroll for navigation
document.querySelectorAll('nav a').forEach(link => {
link.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
    behavior: 'smooth'
    });
});
});

// Highlight active nav link on scroll
window.addEventListener('scroll', () => {
let sections = document.querySelectorAll('section');
let scrollPos = document.documentElement.scrollTop || document.body.scrollTop;

sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop - 60 && scrollPos < sec.offsetTop + sec.offsetHeight) {
document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    document.querySelector(nav [href="#${sec.id}"]).classList.add('active');
    }
});
});

// Contact form validation
document.querySelector("form").addEventListener("submit", function(e) {
e.preventDefault();
const name = this.querySelector('input[type="text"]').value.trim();
const email = this.querySelector('input[type="email"]').value.trim();
const message = this.querySelector('textarea').value.trim();

if (!name || !email || !message) {
    alert("Please fill out all fields!");
} else {
    alert("Thankyou, $ {name}! Your message has been sent.");
    this.reset();
}
});