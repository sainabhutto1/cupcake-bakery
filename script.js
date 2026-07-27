// ==========================================
// SWEET BLISS BAKERY JAVASCRIPT
// ==========================================


// Welcome Message
console.log("Welcome to Sweet Bliss Bakery!");


// Smooth Scroll for Navigation Links
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating...");
    });
});


// Order Buttons
const orderButtons = document.querySelectorAll(".orderBtn, .cart-btn, .offer-btn");

orderButtons.forEach(button => {
    document.querySelector(".orderBtn").addEventListener("click", function () {
    document.querySelector("#products").scrollIntoView({
        behavior: "smooth"
    });
});
});


// ==========================================
// COUNTDOWN TIMER
// ==========================================

let days = document.getElementById("days");
let hours = document.getElementById("hours");
let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");

let totalSeconds = 5 * 24 * 60 * 60;

setInterval(() => {

    let d = Math.floor(totalSeconds / (24 * 60 * 60));
    let h = Math.floor((totalSeconds % (24 * 60 * 60)) / 3600);
    let m = Math.floor((totalSeconds % 3600) / 60);
    let s = totalSeconds % 60;

    days.innerHTML = d;
    hours.innerHTML = h;
    minutes.innerHTML = m;
    seconds.innerHTML = s;

    if (totalSeconds > 0) {
        totalSeconds--;
    }

}, 1000);

// ==========================================
// SHOPPING CART
// ==========================================

let cartCount = 0;

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        alert("🛒 Cupcake added to cart!\n\nTotal Items: " + cartCount);

    });

});

// ==========================================
// WISHLIST
// ==========================================

let wishlistCount = 0;

const wishlistButtons = document.querySelectorAll(".wish-btn");

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        wishlistCount++;

        button.innerHTML = "❤️";

        const wishlistContainer = document.getElementById("wishlistContainer");

wishlistButtons.forEach(button => {

    button.addEventListener("click", function () {

        const product = this.closest(".product-card");

        const name = product.querySelector("h3").innerText;

        const image = product.querySelector("img").src;

        wishlistContainer.innerHTML += `
            <div class="wishlist-item">
                <img src="${image}" width="80">
                <p>${name}</p>
            </div>
        `;

    });

});

    });

});

// ==========================================
// SEARCH PRODUCTS
// ==========================================

const searchInput = document.querySelector(".nav-icons input");

searchInput.addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    const products = document.querySelectorAll(".product-card");

    products.forEach(product => {

        let name = product.querySelector("h3").textContent.toLowerCase();

        if (name.includes(value)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

});

// ==========================================
// CONTACT FORM VALIDATION
// ==========================================

const contactForm = document.querySelector(".contact-form form");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert("✅ Thank you! Your message has been sent successfully.");

    contactForm.reset();

});

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }
    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ==========================================
// DARK MODE
// ==========================================

const darkMode = document.getElementById("darkMode");

darkMode.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

});

// ==========================================
// GALLERY IMAGE POPUP
// ==========================================

const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(image=>{

    image.addEventListener("click",function(){

        window.open(this.src);

    });

});


document.querySelector(".menuBtn").addEventListener("click", function () {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
});


document.querySelector(".about-btn").addEventListener("click", function () {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
});

// ==========================================
// MOBILE MENU
// ==========================================

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", function () {

    nav.classList.toggle("active");

});

const menuLinks = document.querySelectorAll("nav ul li a");

menuLinks.forEach(link => {

    link.addEventListener("click", function(){

        nav.classList.remove("active");

    });

});

document.querySelector(".menuBtn").addEventListener("click", function () {
    document.querySelector("#products").scrollIntoView({
        behavior: "smooth"
    });
});

const navHeart = document.querySelector(".fa-heart");

navHeart.addEventListener("click", function () {
    alert("Wishlist feature coming soon! ❤️");
});

const wishlistIcon = document.getElementById("wishlistIcon");

wishlistIcon.addEventListener("click", function () {

    document.getElementById("wishlist").scrollIntoView({
        behavior: "smooth"
    });

});
