function toggleMenu() {
  let nav = document.querySelector(".nav");
  let menu = document.querySelector(".New");

  nav.classList.toggle("active");
  menu.classList.toggle("click");
}

var typed = new Typed(".input", {
  strings: ["Digital Marketer", "SEO ", "Social Media Strategist", "Content Creator"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true
});
