// ==========================
// CHOLA BROTHERS ENTERPRISES
// Premium Script
// ==========================

// Navbar Shadow on Scroll

window.addEventListener("scroll", () => {


const navbar = document.querySelector(".navbar");

if(window.scrollY > 50){

    navbar.style.boxShadow =
    "0 0 20px rgba(255,123,0,0.5)";

}else{

    navbar.style.boxShadow = "none";

}


});

// Fade In Animation

const observer = new IntersectionObserver((entries)=>{


entries.forEach((entry)=>{

    if(entry.isIntersecting){

        entry.target.classList.add("show");

    }

});


});

const hiddenElements =
document.querySelectorAll(
".business-card,.about,.contact"
);

hiddenElements.forEach((el)=>{
observer.observe(el);
});

// Typing Effect

const text =
"Travel • Hotel • Poultry Farm • Fish Farm";

let index = 0;

function typingEffect(){


const target =
document.querySelector(".hero p");

if(!target) return;

if(index < text.length){

    target.innerHTML += text.charAt(index);

    index++;

    setTimeout(typingEffect,100);

}


}

window.onload = () => {

const target =
document.querySelector(".hero p");

if(target){

    target.innerHTML = "";

    typingEffect();

}


};

// Card Hover Sound Effect Ready

const cards =
document.querySelectorAll(".business-card");

cards.forEach(card => {


card.addEventListener("mouseenter",()=>{

    card.style.transform =
    "translateY(-12px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

    card.style.transform =
    "translateY(0px) scale(1)";

});


});

// Welcome Message

console.log(
"Welcome To Chola Brothers Enterprises"
);
