console.log('Hello World!');
const greet= document.querySelector(".greeting"); 
const hours= document.querySelector("#hrs"); 
const minutes= document.querySelector("#mins"); 
const secondes= document.querySelector("#secs"); 
const jour= document.querySelector("#jour");
const jour_1= document.querySelector("#day-1"); 
const mounth= document.querySelector("#mois"); 
const annee= document.querySelector("#year"); 


setInterval(()=>{
  var currentTime = new Date();
hours.innerHTML= (currentTime.getHours()<10?"0":"")+currentTime.getHours()

  const newLocal = 0;
if (currentTime.getHours() >=newLocal, currentTime.getHours() <=18) {
  greet.innerHTML="Bonjour, Profitez bien de votre journée";
}if (currentTime.getHours() >=newLocal, currentTime.getHours() <18,currentTime.getHours() <15 ) {
  greet.innerHTML="Bonjour, Profitez bien de ce soleil";
} else {
  greet.innerHTML="Bonsoir";
}
minutes.innerHTML= (currentTime.getMinutes()<10?"0":"")+currentTime.getMinutes()
secondes.innerHTML= (currentTime.getSeconds ()<10?"0":"")+currentTime.getSeconds()
},1000/*1000 millisecondes= 1secondes*/);

/*plus tard je mettrai la date
______________________________
*/

