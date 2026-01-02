
  var darkbtn = document.querySelector(".dark-btn-messenger");
  const corps = document.querySelector("*");
  var mainContent = document.querySelectorAll(".container, .container-messenger");
  
  
  
  darkbtn.addEventListener("click", () => {
    /*je vais voir ce que je peux faire à ce niveau */
    console.log("je suis emmanuel "); /*c'est juste pour un test*/
    corps.classList.toggle("dark-mode");
    
  });