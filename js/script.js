// ===============================
// HERO SLIDER
// ===============================

const swiper = new Swiper(".heroSwiper",{

    loop:true,

    speed:1000,

    autoplay:{

        delay:5000,

        disableOnInteraction:false,

    },

    effect:"slide",

    pagination:{

        el:".swiper-pagination",

        clickable:true,

    },

    navigation:{

        nextEl:".swiper-button-next",

        prevEl:".swiper-button-prev",

    },

});

// Close mobile navbar after clicking a link
document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {

    link.addEventListener("click", () => {

        const navbar = document.querySelector(".navbar-collapse");

        if (navbar.classList.contains("show")) {

            new bootstrap.Collapse(navbar).hide();

        }

    });

});

// Highlight active navigation link
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// Back To Top Button

const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topButton.classList.add("show");

    }else{

        topButton.classList.remove("show");

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* ==========================
LOADER
========================== */

/* window.addEventListener("load", function(){

setTimeout(function(){

document.getElementById("loader").style.opacity="0";

setTimeout(function(){

document.getElementById("loader").style.display="none";

},800);

},800);

});
*/

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        loader.style.display = "none";
    }
});


/* ==========================
SCROLL PROGRESS
========================== */

window.addEventListener("scroll", function(){

let winScroll=document.documentElement.scrollTop;

let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

let scrolled=(winScroll/height)*100;

document.getElementById("progressBar").style.width=scrolled+"%";

});

/* ==========================
NAVBAR EFFECT
========================== */

window.addEventListener("scroll", function(){

const navbar=document.querySelector(".navbar");

if(window.scrollY>80){

navbar.classList.add("scrolled");

}else{

navbar.classList.remove("scrolled");

}

});

/* ==========================
BACK TO TOP
========================== 

const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", function(){

if(window.scrollY>300){

topButton.style.display="flex";

}else{

topButton.style.display="none";

}

});

topButton.addEventListener("click", function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

});
*/