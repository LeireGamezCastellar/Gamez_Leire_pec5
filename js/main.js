

// CURSOR PERSONALIZADO

const hasMouse = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;


if (hasMouse) {

    const cursor = document.createElement("div");
    cursor.classList.add("custom-cursor");
    document.body.classList.add("custom-cursor-active");
    document.body.appendChild(cursor);
    document.addEventListener("mousemove", function(event) {

        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";

        cursor.classList.add("cursor-visible");
    });

    document.addEventListener("mouseover", function(event) {
        const clickableElement = event.target.closest(
            "a, button, [role='button']"
        );
        if (clickableElement) {

            cursor.classList.add("cursor-hover");

        } else {

            cursor.classList.remove("cursor-hover");

        }

    });

    document.addEventListener("mouseleave", function() {

        cursor.classList.remove("cursor-visible");

    });

    document.addEventListener("mouseenter", function() {

        cursor.classList.add("cursor-visible");

    });

}



// NEXT PROJECT

const randomProject = document.querySelector("#random-project");

if (randomProject) {
    const projects = [
        "./proyecto-mapping-1.html"
    ];
    randomProject.addEventListener("click", function(event) {
        event.preventDefault();

        const currentPage = window.location.pathname;

        if (currentPage.endsWith("proyecto-mapping-1.html")) {

            window.location.href = "./my-work.html";

        } else {

            window.location.href = projects[0];

        }

    });

}


// MENÚ HAMBURGUESA

const menuToggle = document.querySelector("#menu-toggle");
const header = document.querySelector(".header");
const navigation = document.querySelector("#main-navigation");

if (menuToggle && header && navigation) {

    menuToggle.addEventListener("click", function() {

        const isOpen = header.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });

    navigation.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            header.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open menu");

        });

    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            header.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open menu");

        }

    });

}


// LIGHTBOX

const lightbox = document.querySelector("#lightbox");

if (lightbox) {

    const galleryItems = document.querySelectorAll(
        ".image-box img, .image-box video"
    );

    const lightboxImage = document.querySelector("#lightbox-image");
    const lightboxVideo = document.querySelector("#lightbox-video");

    const counter = document.querySelector("#lightbox-counter");

    const closeButton = document.querySelector("#lightbox-close");
    const prevButton = document.querySelector("#lightbox-prev");
    const nextButton = document.querySelector("#lightbox-next");

    let currentIndex = 0;


    function openLightbox(index) {

        currentIndex = index;

        updateLightbox();

        lightbox.classList.add("active");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }



    function updateLightbox() {

        const item = galleryItems[currentIndex];

        lightboxVideo.pause();

        lightboxVideo.removeAttribute("src");
        lightboxVideo.load();

        lightboxImage.classList.remove("active");
        lightboxVideo.classList.remove("active");


        if (item.tagName === "IMG") {

            lightboxImage.src = item.src;
            lightboxImage.alt = item.alt;

            lightboxImage.classList.add("active");

        }


        if (item.tagName === "VIDEO") {

            lightboxVideo.src = item.currentSrc || item.src;

            lightboxVideo.classList.add("active");

        }


        counter.textContent =
            (currentIndex + 1) + " / " + galleryItems.length;

    }


    function closeLightbox() {

        lightboxVideo.pause();

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    function nextItem() {

        currentIndex++;

        if (currentIndex >= galleryItems.length) {
            currentIndex = 0;
        }

        updateLightbox();

    }


    function previousItem() {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = galleryItems.length - 1;
        }

        updateLightbox();

    }


    galleryItems.forEach(function(item, index) {

        item.addEventListener("click", function() {

            openLightbox(index);

        });

    });


    closeButton.addEventListener("click", closeLightbox);

    nextButton.addEventListener("click", nextItem);

    prevButton.addEventListener("click", previousItem);


    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    document.addEventListener("keydown", function(event) {

        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            nextItem();
        }

        if (event.key === "ArrowLeft") {
            previousItem();
        }

    });

}