let currentYear = new Date().getFullYear();

let footerText = document.getElementById("footer-text");

let myName = "Vinn Duyvesteijn";

let Workweeks = 8;
let PizzaPerWeek = 3;
let totalpizza = Workweeks * PizzaPerWeek;
console.log(totalpizza + " pizza's in totaal");

footerText.innerHTML = currentYear + " - Gemaakt door " + myName + ", gemaakt in een periode van " + Workweeks + " weken. In totaal heb ik in die tijd " + totalpizza + " pizza's op.";


let minuten1 = document.getElementById("minuten1");

let wordCount1 = 105;
let readingTime1 = Math.ceil(wordCount1 / 200);

minuten1.innerHTML = readingTime1 + " minuten lezen";
console.log(readingTime1);
// document.getElementById("minuten1").innerHTML = "test"

let minuten2 = document.getElementById("minuten2");

let wordCount2 = 103;
let readingTime2 = Math.ceil(wordCount2 / 200);

minuten2.innerHTML = readingTime2 + " minuten lezen";
console.log(readingTime2);


let minuten3 = document.getElementById("minuten3");

let wordCount3 = 100;
let readingTime3 = Math.ceil(wordCount3 / 200);

minuten3.innerHTML = readingTime3 + " minuten lezen";
console.log(readingTime3);


function acceptCookies() {
    document.getElementById("cookiebanner").style.display = "none";
}

function refuseCookies() {
    document.getElementById("cookietext").innerHTML = "Echt niet? Het zijn maar cookies.";
    document.getElementById("refuse-button").style.display = "none"
    document.getElementById("refuse-again-button").style.display = "inline-block"
}

function refuseAgain() {
    document.getElementById("cookietext").innerHTML = "Oke dan niet!";
    document.getElementById("refuse-again-button").style.display = "none"
    document.getElementById("accept-button").innerHTML = "sluiten"
}