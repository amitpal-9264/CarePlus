
  
alert("Welcome to CarePlus Health!");

let menuBtn = document.getElementById("menu-btn");
let nav = document.querySelector("header nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("active");
});



