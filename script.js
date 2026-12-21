
/* =====================================
   PERSONAL DETAILS
   Change these details for each cousin.
===================================== */
const person = "Charmi"

const birthdayPerson = {

    name: `${person}`,

    heroMessage:
        "A little corner of the universe, made to celebrate you.",

    letter: `Dear ${person},

I hope your day is filled with happiness,
laughter and beautiful surprises.

Keep smiling, keep dreaming and keep
being the wonderful person you are.

May this new year of your life bring you
everything your heart wishes for.

Happy Birthday!

With lots of love ❤️`,

 

    /* HER SOLO PHOTOS */
    soloPhotos: [

        {
            src: "assests/photos/solo1.jpeg",
            caption: "Effortlessly beautiful"
        },

        {
            src: "assests/photos/solo2.jpeg",
            caption: "Simply Charmi ✨"
        },

        {
            src: "assests/photos/solo4.jpeg",
            caption: "No filter needed"
        },

        {
            src: "assests/photos/solo3.jpeg",
            caption: "Main character energy"
        }

    ],

    /* PHOTOS OF YOU BOTH */
    togetherPhotos: [

        {
            src: "assests/photos/together1.jpeg",
            caption: "Our moment"
        },

        {
            src: "assests/photos/together2.jpeg",
            caption: "Memories together"
        },

        {
            src: "assests/photos/together3.jpeg",
            caption: "Travelling memories"
        }

    ]

};


/* =====================================
   DISPLAY PERSONAL DETAILS
===================================== */

document.getElementById("birthdayName").textContent =
    birthdayPerson.name;

document.getElementById("footerName").textContent =
    birthdayPerson.name;

document.getElementById("heroMessage").textContent =
    birthdayPerson.heroMessage;

document.getElementById("birthdayLetter").textContent =
    birthdayPerson.letter;


/* =====================================
   PHOTO GALLERY FUNCTION
===================================== */

function createGallery(galleryId, photos, label) {

    const gallery = document.getElementById(galleryId);

    gallery.innerHTML = "";

    photos.forEach((photo, index) => {

        const card = document.createElement("div");

        card.className = "photo-card";

        const placeholder = document.createElement("div");

        placeholder.className = "photo-placeholder";

        placeholder.innerHTML = `
            <span class="plus">＋</span>
            <strong>Photo ${index + 1}</strong>
            <small>Add ${label} here</small>
        `;

        if (photo.src) {

            const image = document.createElement("img");

            image.src = photo.src;
            image.alt = photo.caption;
            image.addEventListener("click", function () {
                const availablePhotos = photos.filter(p => p.src);
                const selectedIndex = availablePhotos.indexOf(photo);

                openLightbox(availablePhotos, selectedIndex);
            });

            image.onerror = function () {
                image.remove();
            };

            card.appendChild(image);

        }

        card.appendChild(placeholder);

        if (photo.src) {
            placeholder.style.display = "none";

            card.querySelector("img").addEventListener("error", () => {
                placeholder.style.display = "flex";
            });
        }

        const caption = document.createElement("div");

        caption.className = "photo-caption";

        caption.textContent = photo.caption;

        card.appendChild(caption);

        gallery.appendChild(card);

    });

}


/* =====================================
   LOAD BOTH GALLERIES
===================================== */

createGallery(
    "soloGallery",
    birthdayPerson.soloPhotos,
    "her photo"
);

createGallery(
    "togetherGallery",
    birthdayPerson.togetherPhotos,
    "a photo of you together"
);


/* =====================================
   MAKE A WISH
===================================== */

// const wishButton = document.getElementById("wishButton");

// wishButton.addEventListener("click", function () {

//     document.getElementById("wishMessage").textContent =
//         "May your sweetest wishes come true! ✨";

//     wishButton.textContent = "Wish sent ♥";

// });


/* =====================================
   BACKGROUND MUSIC
   Gentle original synthesized melody.
===================================== */



let noteIndex = 0;

const melody = [
    261.63,
    329.63,
    392.00,
    329.63,
    293.66,
    349.23,
    440.00,
    349.23
];

// HAPPY BIRTHDAY MUSIC

const birthdayMusic = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

birthdayMusic.volume = 0.5;

musicButton.addEventListener("click", async function() {

  if (!musicPlaying) {

    try {
      await birthdayMusic.play();

      musicPlaying = true;
      musicButton.textContent = "♫ Pause Music";

    } catch (error) {
      console.log("Music could not be played:", error);
    }

  } else {

    birthdayMusic.pause();

    musicPlaying = false;
    musicButton.textContent = "♫ Play Music";

  }

});

// Reset button when song finishes
birthdayMusic.addEventListener("ended", function() {
  musicPlaying = false;
  musicButton.textContent = "♫ Play Music";
});

document.getElementById("musicButton")
    .addEventListener("click", async function () {

        if (!audioContext) {

            audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

        }

        if (audioContext.state === "suspended") {

            await audioContext.resume();

        }

        musicPlaying = !musicPlaying;

        if (musicPlaying) {

            this.textContent = "♫ Pause Music";

            playNote();

            musicInterval = setInterval(playNote, 850);

        } else {

            this.textContent = "♫ Play Music";

            clearInterval(musicInterval);

        }

    });


/* =================================
   GIFT OPENING ANIMATION
================================= */

// FINAL BIRTHDAY CELEBRATION

const giftIntro = document.getElementById("giftIntro");
const giftBox = document.getElementById("giftBox");
const openGiftButton = document.getElementById("openGift");

const celebrationLayer = document.getElementById("celebrationLayer");

function startBirthdayCelebration() {

    const colors = [
        "#e5c98b",
        "#f7f2e8",
        "#e88d9b",
        "#8bc9a8",
        "#b49be8",
        "#f5bd65"
    ];

    // Create confetti
    for (let i = 0; i < 120; i++) {
        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (Math.random() * 3 + 3) + "s";

        confetti.style.animationDelay =
            Math.random() * 1.5 + "s";

        confetti.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        celebrationLayer.appendChild(confetti);

        setTimeout(() => confetti.remove(), 7000);
    }

    // Create floating balloons
    for (let i = 0; i < 12; i++) {
        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.style.left = Math.random() * 95 + "%";
        balloon.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        balloon.style.animationDuration =
            (Math.random() * 5 + 7) + "s";

        balloon.style.animationDelay =
            Math.random() * 3 + "s";

        celebrationLayer.appendChild(balloon);

        setTimeout(() => balloon.remove(), 16000);
    }

    // Animate birthday girl's name
    const birthdayName = document.getElementById("birthdayName");

    birthdayName.classList.add("birthday-celebration");

    setTimeout(() => {
        birthdayName.classList.remove("birthday-celebration");
    }, 5000);
}

openGiftButton.addEventListener("click", function () {

    openGiftButton.disabled = true;
    openGiftButton.textContent = "Opening your surprise...";

    giftBox.classList.add("open");

    startBirthdayCelebration();

    setTimeout(() => {
        giftIntro.classList.add("hide");
    }, 1000);

});


/* =================================
   CREATE FLOATING PARTICLES
================================= */

const particleLayer = document.getElementById("particleLayer");

function createParticles() {

    const particleCount = 35;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";

        const size = Math.random() * 4 + 2;

        const duration = Math.random() * 12 + 8;

        const delay = Math.random() * 15;

        particle.style.width = `${size}px`;

        particle.style.height = `${size}px`;

        particle.style.left = `${Math.random() * 100}%`;

        particle.style.animationDuration = `${duration}s`;

        particle.style.animationDelay = `-${delay}s`;

        particleLayer.appendChild(particle);

    }

}

createParticles();



/* =================================
   BLOW OUT BIRTHDAY CANDLES
================================= */

const blowButton = document.getElementById("blowCandles");

const cakeSection = document.querySelector(".cake-section");

const cakeMessage = document.getElementById("cakeMessage");

blowButton.addEventListener("click", function () {

    cakeSection.classList.add("blown");

    cakeMessage.classList.add("show");

    blowButton.textContent = "Wish Made! 💚";

    blowButton.disabled = true;

});


/* =================================
   SECRET LETTER REVEAL
================================= */

const envelopeButton =
    document.getElementById("envelopeButton");

const secretMessage =
    document.getElementById("secretMessage");

envelopeButton.addEventListener("click", function () {

    if (this.classList.contains("open")) return;

    this.classList.add("open");

    document.querySelector(".envelope-hint").textContent =
        "A little message, just for you... 💚";

    setTimeout(() => {

        secretMessage.classList.add("show");

        secretMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 900);

});

// PHOTO LIGHTBOX

// PHOTO LIGHTBOX SLIDESHOW

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");

const lightboxClose = document.getElementById("lightboxClose");
const previousPhoto = document.getElementById("previousPhoto");
const nextPhoto = document.getElementById("nextPhoto");

let currentPhotos = [];
let currentPhotoIndex = 0;

function openLightbox(photos, index) {
    currentPhotos = photos;
    currentPhotoIndex = index;

    showCurrentPhoto();

    lightbox.classList.add("show");
    document.body.style.overflow = "hidden";
}

function showCurrentPhoto() {
    const photo = currentPhotos[currentPhotoIndex];

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.caption;
    lightboxCaption.textContent = photo.caption;

    lightboxCounter.textContent =
        `${currentPhotoIndex + 1} / ${currentPhotos.length}`;
}

function showNextPhoto() {
    if (currentPhotos.length === 0) return;

    currentPhotoIndex =
        (currentPhotoIndex + 1) % currentPhotos.length;

    showCurrentPhoto();
}

function showPreviousPhoto() {
    if (currentPhotos.length === 0) return;

    currentPhotoIndex =
        (currentPhotoIndex - 1 + currentPhotos.length) %
        currentPhotos.length;

    showCurrentPhoto();
}

function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "";

    setTimeout(() => {
        if (!lightbox.classList.contains("show")) {
            lightboxImage.src = "";
            currentPhotos = [];
            currentPhotoIndex = 0;
        }
    }, 300);
}

nextPhoto.addEventListener("click", showNextPhoto);
previousPhoto.addEventListener("click", showPreviousPhoto);
lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showNextPhoto();
    }

    if (event.key === "ArrowLeft") {
        showPreviousPhoto();
    }
});

// PERSONAL SECRET MESSAGE

// FUTURE MESSAGE TIME CAPSULE

const timeCapsule = document.getElementById("timeCapsule");
const futureLetter = document.getElementById("futureLetter");
const capsuleHint = document.getElementById("capsuleHint");

timeCapsule.addEventListener("click", function() {

  if (futureLetter.classList.contains("show")) return;

  futureLetter.classList.add("show");

  capsuleHint.textContent = "A message from the future, just for you 💚";

  timeCapsule.innerHTML = `
    <div class="capsule-icon">💌</div>
    <span>MESSAGE UNLOCKED</span>
  `;

  timeCapsule.style.cursor = "default";

  setTimeout(() => {
    futureLetter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 300);

});

// SEND YOUR BROTHER LOVE

const brotherLoveButton =
  document.getElementById("brotherLoveButton");

brotherLoveButton.addEventListener("click", function() {

  const brotherNumber = "917990676904";

  const message = `${person} sent you some love!`;

  const whatsappURL =
    `https://wa.me/${brotherNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

});