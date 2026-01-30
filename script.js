const counterEl = document.querySelector(".counter");
const loadingBarEl = document.querySelector(".front");

let index = 0;

loading();
function loading() {
    counterEl.textContent = index + "%";
    loadingBarEl.style.width = index + "%";
    index++;

    if (index <= 100) {
        setTimeout(loading, 30);
    }
}