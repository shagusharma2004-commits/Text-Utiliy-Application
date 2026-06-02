let inp = document.getElementById("text1");
let para = document.getElementById("output");
let upperBtn = document.querySelector(".upper");
let lowerBtn = document.querySelector(".lower");
let colorBtn = document.querySelector(".color");
let resetBtn = document.querySelector(".reset");
let lengthText = document.getElementById("length");
let colorInput = document.getElementById("colorInput");
let system = document.body;
let toggle = document.querySelector(".toggle");
toggle.addEventListener("click", function () {
    system.classList.toggle("dark");
    if (system.classList.contains("dark")) {
        toggle.innerText = "☀️";
    } else {
        toggle.innerText = "🌙";
    }
});
inp.addEventListener("input", function(e){
    let data = e.target.value;
    para.innerText = data;
    lengthText.innerText = "Length: " + data.length;
});
upperBtn.addEventListener("click", function(){
    para.innerText = para.innerText.toUpperCase();
});

lowerBtn.addEventListener("click", function(){
    para.innerText = para.innerText.toLowerCase();
});
colorBtn.addEventListener("click", function(){
    let color = colorInput.value;
    para.style.backgroundColor = color;
});
resetBtn.addEventListener("click", function(){
    inp.value = "";
    para.innerText = "Output will appear here...";
    para.style.color = "#444";
    lengthText.innerText = "Length: 0";
});