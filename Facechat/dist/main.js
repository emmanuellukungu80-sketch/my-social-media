var settingmenu= document.querySelector(".setting-menu"); 
var darkbtn= document.getElementById("dark-btn");
const body= document.querySelector("body"); 
var mainContent= document.querySelectorAll(".right-side, .left-side"); 


darkbtn.addEventListener("click", ()=>{
  /*je vais voir ce que je peux faire à ce niveau */
  console.log("je suis emmanuel ");/*c'est juste pour un test*/
  body.classList.toggle("dark-mode"); 

}); 

/*JE VAIS PLUTOT UTILISER UN SYSTEME DE CLASSE
titre de la classe: "dark-mode"

*/


function MenuSettingToggle(){
  settingmenu.classList.toggle("setting-menu-heigt"); 
}
darkbtn.onclick= function(){
  darkbtn.classList.toggle("dark-btn-on")
}
function moreBtnOptions (){
  var btnMore= document.querySelector(".more"); 
  var btnMore_1= document.querySelector(".more-1"); 
  var btnMore_2= document.querySelector(".more-2"); 
  var btnMore_3= document.querySelector(".more-3"); 

  btnMore.addEventListener("click", ()=>{
    console.log("je suis emmanuel ");
    btnMore.classList.toggle("open-more");
  })
  btnMore_1.addEventListener("click", ()=>{
    console.log("je suis emmanuel ");
    btnMore.classList.toggle("open-more-1"); 
  })
  btnMore_2.addEventListener("click", ()=>{
    console.log("je suis emmanuel ");
    btnMore.classList.toggle("open-more-2"); 
  })
  btnMore_3.addEventListener("click", ()=>{
    console.log("je suis emmanuel ");
    btnMore.classList.toggle("open-more-3");
  })
}
moreBtnOptions();
const menuMessengerMobile = ()=>{
  var mainBtn= document.querySelector(".nav-right .menu");
  var main_circuit= document.querySelector(".right-side"); 
  mainBtn.addEventListener("click", ()=>{
    main_circuit.classList.toggle("show-menu-right");
    main_circuit.style= "transition: .8s;"
  })
}








menuMessengerMobile()