

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-link");

menuToggle.addEventListener("click", function() {
  navLinks.classList.toggle("active");
});

/* Smooth scrolling */

document.querySelectorAll('nav a').forEach(anchor => {

anchor.addEventListener('click', function(e) {

e.preventDefault();

document.querySelector(this.getAttribute('href')).scrollIntoView({

behavior:'smooth'

});

});

});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCounter, 20);
    }
    else{
      counter.innerText = target + "+";
    }

  };

  updateCounter();

});

const form = document.querySelector(".contact-form");
const message = document.querySelector(".success-message");

form.addEventListener("submit", function(e){

e.preventDefault();

message.style.display = "block";
message.textContent = "Message sent successfully!";

form.reset();

setTimeout(()=>{
message.style.display="none";
},2000);

});