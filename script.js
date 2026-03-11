function showScreen(screenId){

document.querySelectorAll(".screen-card")
.forEach(card => card.classList.remove("active"));

document.getElementById(screenId)
.classList.add("active");

}