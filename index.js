let countEl = document.getElementById("count-el");
let passengerInfo = document.getElementById("passenger-info");
let count = 0;

function incrementPassenger() {
    count += 1;
    countEl.textContent = count;
}

function save() {
    let countStr = count + " - ";
    passengerInfo.textContent += countStr;
    countEl.textContent = 0;
    count = 0;
}

let resetBtn = document.getElementById("reset-btn");

resetBtn.addEventListener("click", function() {
    passengerInfo.textContent = "Previous entries: ";
});
