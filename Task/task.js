const galleryTrack = document.getElementById("floatingGalleryTrack");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");

  galleryNext.addEventListener("click", () => {
    const card = document.querySelector(".pg-gallery-card");
    const scrollAmount = card.offsetWidth + 28;
    galleryTrack.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });

  galleryPrev.addEventListener("click", () => {
    const card = document.querySelector(".pg-gallery-card");
    const scrollAmount = card.offsetWidth + 28;
    galleryTrack.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });
  const tenantSliderTrack = document.getElementById("tenantSliderTrack");
  const tenantPrev = document.getElementById("tenantPrev");
  const tenantNext = document.getElementById("tenantNext");

  tenantNext.addEventListener("click", () => {
    const card = document.querySelector(".tenant-card");
    const gap = 34;
    const scrollAmount = card.offsetWidth + gap;
    tenantSliderTrack.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });

  tenantPrev.addEventListener("click", () => {
    const card = document.querySelector(".tenant-card");
    const gap = 34;
    const scrollAmount = card.offsetWidth + gap;
    tenantSliderTrack.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });
  const counters = document.querySelectorAll(".counter");
  let started = false;

  function runCounter() {
    if (started) return;

    const section = document.querySelector(".pgnow-stats-section");
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100;

    if (sectionTop < triggerPoint) {
      counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        let count = 0;
        const increment = Math.ceil(target / 100);

        const updateCounter = () => {
          if (count < target) {
            count += increment;
            if (count > target) count = target;
            counter.innerText = count;
            requestAnimationFrame(updateCounter);
          } else {
            counter.innerText = target;
          }
        };

        updateCounter();
      });

      started = true;
    }
  }

  window.addEventListener("scroll", runCounter);
  window.addEventListener("load", runCounter);
  const slider = document.getElementById("slider");

let scrollAmount = 0;

function slideLeft() {

slider.scrollBy({
left: -300,
behavior: "smooth"
});

}

function slideRight() {

slider.scrollBy({
left: 300,
behavior: "smooth"
});

}

const callbackOverlay = document.getElementById("callbackOverlay");
const closeCallbackPopup = document.getElementById("closeCallbackPopup");
const callbackForm = document.getElementById("callbackForm");
const mobileNumber = document.getElementById("mobileNumber");

// close popup button
closeCallbackPopup.addEventListener("click", function () {
  callbackOverlay.classList.add("callback-hidden");
});

// click outside modal to close
callbackOverlay.addEventListener("click", function (e) {
  if (e.target === callbackOverlay) {
    callbackOverlay.classList.add("callback-hidden");
  }
});

// allow only numbers
mobileNumber.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "").slice(0, 10);
});

// form submit
callbackForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const numberValue = mobileNumber.value.trim();

  if (numberValue.length !== 10) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  alert("Callback request submitted successfully.");
  callbackOverlay.classList.add("callback-hidden");
});

// optional auto popup after 2 seconds
window.addEventListener("load", function () {
  setTimeout(function () {
    callbackOverlay.classList.remove("callback-hidden");
  }, 2000);
});





