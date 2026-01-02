console.log("je suis emmanuel");
let disc_1 = document.querySelector(".cv-1");
let disc_2 = document.querySelector(".cv-2");
let disc_3 = document.querySelector(".cv-3");

let msn_container = document.querySelector(".container-messenger");
let all = document.querySelector(".container");
let right_side_messenger = document.querySelector(".container-plus");
/*ce que je vais faire, c'est que je vais créer une fonction qui vas gérer les mouvements des conversations*/
let button_back = document.querySelectorAll(".back-button");
let button_back_2 = document.querySelectorAll(".back-button-2");
let button_back_3 = document.querySelectorAll(".back-button_3");

let button_count_emmanuel = document.querySelector(".cv-1 .count");
let button_count_djo = document.querySelector(".cv-2 .count");
let button_count_vic = document.querySelector(".cv-3 .count");
let displayer_1= document.querySelector(".inside-conversation");
let displayer_2= document.querySelector(".inside-conversation-2");
let displayer_3= document.querySelector(".inside-conversation-3");


const conversation_mouvements = () => {
    console.log("je suis emmanuel, je suis ravi de faire votre connaissance.");
    /*la class que je vais créer vas s'appeller ".show_conversation-1"*/
    disc_1.addEventListener("click", () => {
        all.classList.remove("show_conversation-2"); 
        all.classList.add("show_conversation-1");
        disc_1.style = " border: none; background: white; "
        disc_2.style = " border: none; background: transparent; "
        disc_3.style = " border: none; background: transparent; "
        button_count_emmanuel.style.opacity = "0";
        displayer_2.style= "height: 0; opacity: 0;";
        displayer_3.style= "height: 0; opacity: 0;";
        displayer_1.style= "height: 100%; opacity: 1;";

    })
    /***------------------------------------------------------------------------------------------------------ */
    disc_2.addEventListener("click", () => {
        console.log(" je suis chez jo");
        all.classList.remove("show_conversation-1");
        all.classList.add("show_conversation-2");
        disc_2.style = " border: none; background: white; ";
        disc_1.style = " border: none; background: transparent; ";
        disc_3.style = " border: none; background: transparent; ";
        button_count_djo.style.opacity = "0";
        displayer_1.style= "height: 0; opacity: 0;";
        displayer_3.style= "height: 0; opacity: 0;";
        displayer_2.style= "height: 100%; opacity: 1;";
    
    })
    /***------------------------------------------------------------------------------------------------------ */
    disc_3.addEventListener("click", () => {
        console.log(" je suis chez vic");
        all.classList.remove("show_conversation-1");
        all.classList.remove("show_conversation-2");
        all.classList.add("show_conversation-3");
        disc_3.style = " border: none; background: white; ";
        disc_1.style = " border: none; background: transparent; "
        disc_2.style = " border: none; background: transparent; "
        button_count_djo.style.opacity = "0";
        displayer_1.style= "height: 0; opacity: 0;";
        displayer_2.style= "height: 0; opacity: 0;";z
        displayer_3.style= "height: 100%; opacity: 1;";
    })
    button_back.forEach(button_backs =>{
        button_backs.addEventListener("click", () => {
            console.log("emmanuel est dans la place")
            all.classList.remove("show_conversation-1");
        });
    })
    button_back_2.forEach(button_backs_2 =>{
        button_backs_2.addEventListener("click", () => {
            console.log("emmanuel est dans la place")
            all.classList.remove("show_conversation-2");
        });
    })
    button_back_3.forEach(button_backs_3 =>{
        button_backs_3.addEventListener("click", () => {
            console.log("emmanuel est dans la place");
            all.classList.remove("show_conversation-2");
        });
    })
    

}
conversation_mouvements();