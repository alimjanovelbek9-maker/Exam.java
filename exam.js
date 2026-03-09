
let a = prompt("1-sonni kiriting");
let amal = prompt("Tanlang (+ - * /)");
let b = prompt("2-sonni kiriting");

document.getElementById("son1").innerHTML = a;
document.getElementById("amal").innerHTML = amal;
document.getElementById("son2").innerHTML = b;

function hisobla(){

a = Number(a);
b = Number(b);

let natija;

if(amal=="+"){
natija = a + b;
}

else if(amal=="-"){
natija = a - b;
}

else if(amal=="*"){
natija = a * b;
}

else if(amal=="/"){
natija = a / b;
}

document.getElementById("javob").innerHTML = "Natija: " + natija;
}