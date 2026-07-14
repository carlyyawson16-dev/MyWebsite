const bookingForm = document.querySelector(".booking-form");

bookingForm.addEventListener("submit", function(e){
    e.preventDefault();

    alert("Thank you for booking with Zany_Edit Photography. We will contact you shortly.");

    bookingForm.reset();
});
window.addEventListener("load", function(){
    document.getElementById("loader").style.display = "none";
});
const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");

galleryImages.forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

const updateCounter = () => {

const target = +counter.getAttribute('data-target');
const count = +counter.innerText;

const increment = target / 100;

if(count < target){
counter.innerText = Math.ceil(count + increment);
setTimeout(updateCounter,20);
}else{
counter.innerText = target;
}

};

updateCounter();

});
document.getElementById("themeBtn")
.addEventListener("click", () => {

document.body.classList.toggle("light-mode");

});
document.getElementById("bookingForm").addEventListener("submit", function(e){

e.preventDefault();

window.open(
"https://wa.me/233539902439?text=Test Booking",
"_blank"
);

});