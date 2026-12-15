let currentYear = new Date().getFullYear();

let footerText = document.getElementById("footer-text");

let myName = "Vinn Duyvesteijn";

let Workweeks = 8;
let PizzaPerWeek = 3;
let totalpizza = Workweeks * PizzaPerWeek;
console.log(totalpizza + " pizza's in totaal");

footerText.innerHTML = currentYear + " - Gemaakt door " + myName + ", gemaakt in een periode van " + Workweeks + " weken. In totaal heb ik in die tijd " + totalpizza + " pizza's op.";