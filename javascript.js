
  
alert("Welcome to CarePlus Health!");

  
document.querySelector(".btn-primary").onclick = function () {
    this.innerText = "Clicked!";
};

  
document.querySelector("form").onsubmit = function () {
    alert("Form submitted successfully!");
};


