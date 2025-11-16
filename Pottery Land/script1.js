
document.addEventListener("DOMContentLoaded", function(){
  document.querySelectorAll(".favbtn").forEach(button=>{
    button.addEventListener("click", function(){
      const icon = this.querySelector(".favicon");
      icon.classList.toggle("bi-heart");
      icon.classList.toggle("bi-heart-fill");
    })
  })
})


document.addEventListener("DOMContentLoaded", ()=>{
  const cards = document.querySelectorAll(".card");

  cards.forEach(card=>{
    card.addEventListener("mouseover",()=>{
      card.style.transform = "scale(1.1)";
      card.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.2)";
    });

    card.addEventListener("mouseleave", ()=>{
      card.style.transform = "scale(1)";
      card.style.boxShadow = "0 4px 4px rgba(0, 0, 0, 0)";
    })
  })
})

document.addEventListener("DOMContentLoaded", function(){
  const addtocartbutton = document.querySelectorAll("#cart");
  const cartcount = document.getElementById("cartcount");

  addtocartbutton.forEach(button=>{
    button.addEventListener("click", function(e){
      e.preventDefault();
      let currentCount = parseInt(cartcount.textContent);
      cartcount.textContent = currentCount+1;
    })
  })
})

document.addEventListener("DOMContentLoaded", function(){
  const text = document.querySelector("#products");
  text.addEventListener("mouseenter", ()=>{
    text.style.color = "pink";
  })
  text.addEventListener("mouseleave", ()=>{
    text.style.color = "";
  })
})

document.addEventListener("DOMContentLoaded", function(){
  const text = document.querySelector("#Amenities");
  text.addEventListener("mouseenter", ()=>{
    text.style.color = "pink";
  })
  text.addEventListener("mouseleave", ()=>{
    text.style.color = "";
  })
})


function myfunction(){
  const text = document.getElementById("inputtext");
  const para = document.getElementById("demo");
  para.innerText = text.value;
}