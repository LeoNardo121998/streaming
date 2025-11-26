// Modal
function openModal(title, price){
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-price").innerText = "Precio: " + price;
  document.getElementById("modal").style.display = "flex";
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}

// FAQ toggle
document.querySelectorAll(".faq-question").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    let answer = btn.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});
