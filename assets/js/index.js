//navbar
document.addEventListener("DOMContentLoaded", function() {
    let t = document.getElementById("menu-toggle"),
        e = document.getElementById("mobile-menu"),
        a = document.querySelectorAll(".hamburger-line"),
        n = !1;

    function o() {
        return window.innerWidth >= 640 ? {
            first: "rotate(45deg) translate(6px, 6px)",
            last: "rotate(-45deg) translate(6px, -6px)"
        } : {
            first: "rotate(45deg) translate(6px, 6px)",
            last: "rotate(-45deg) translate(6px, -6px)"
        }
    }
    a.forEach(t => {
            t.style.transition = "transform 0.3s ease-in-out, opacity 0.3s ease-in-out"
        }),
        t.addEventListener("click", function() {
            n = !n;
            let t = o();
            n ? (e.classList.remove("-translate-x-full"),
                document.body.style.overflow = "hidden",
                document.body.style.position = "fixed",
                document.body.style.width = "100%",
                a[0].style.transform = t.first,
                a[1].style.opacity = "0",
                a[2].style.transform = t.last,
                a[0].style.backgroundColor = "#FFFFFF",
                a[1].style.backgroundColor = "#FFFFFF",
                a[2].style.backgroundColor = "#FFFFFF") : (e.classList.add("-translate-x-full"),
                document.body.style.overflow = "",
                document.body.style.position = "",
                document.body.style.width = "",
                a[0].style.transform = "rotate(0) translate(0, 0)",
                a[1].style.opacity = "1",
                a[2].style.transform = "rotate(0) translate(0, 0)",
                a[0].style.backgroundColor = "#000000",
                a[1].style.backgroundColor = "#000000",
                a[2].style.backgroundColor = "#000000")
        }),
        window.addEventListener("resize", function() {
            if (n) {
                let t = o();
                a[0].style.transform = t.first,
                    a[2].style.transform = t.last
            }
        });
    let i = document.querySelector(".our-services a"),
        s = document.querySelector(".dropdown-menu"),
        r = i.querySelector("svg");
    i.addEventListener("click", function(t) {
            t.preventDefault(),
                s.classList.toggle("hidden"),
                r.classList.toggle("rotate-180"),
                s.classList.contains("hidden") ? (s.style.opacity = "0",
                    s.style.transform = "scale(0.95)") : (s.style.opacity = "1",
                    s.style.transform = "scale(1)")
        }),
        s.addEventListener("click", function(t) {
            t.stopPropagation()
        }),
        document.addEventListener("click", function(t) {
            i.contains(t.target) || s.contains(t.target) || (s.classList.add("hidden"),
                s.style.opacity = "0",
                s.style.transform = "scale(0.95)",
                r.classList.remove("rotate-180"))
        })
});



$(document).ready(function() {
    // Initialize Carousel
    var $owlCarousel1 = $(".service-carousel").owlCarousel({
        loop: true,
        center: true,
        margin: 30,
        nav: false,
        dots: false, // disable default dots
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1
            },
            450: {
                items: 1.5
            },
            760: {
                items: 3
            },
        },
    });
    var $owlCarousel2 = $owlCarousel1; // if only 1 carousel, use same reference

    // Custom Dots Setup
    var $customDots = $(".custom-dots");
    var totalSlides = $(".service-carousel .item").length;
    var numDots = 5; // adjust if needed
    $customDots.empty();

    for (var i = 0; i < numDots; i++) {
        var $dot = $(`<button class="dot" data-slide="${i}"></button>`);

        // ✅ Add accessible name
        $dot.attr("aria-label", `Go to slide ${i + 1}`);

        // ✅ Add invisible touch target without changing visuals
        $dot.css("position", "relative"); // needed for pseudo hitbox
        var $hitbox = $("<span></span>").css({
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "48px",
            height: "48px",
            transform: "translate(-50%, -50%)",
            background: "transparent",
            "pointer-events": "auto",
            "z-index": 1,
        });
        $dot.append($hitbox);

        $customDots.append($dot);
    }

    // Activate first dot
    $customDots.find(".dot").first().addClass("active");

    function updateActiveDot(carouselIndex) {
        var dotIndex = Math.floor(carouselIndex % numDots);
        $customDots.find(".dot").removeClass("active");
        $customDots.find(`.dot[data-slide="${dotIndex}"]`).addClass("active");
    }

    // Dot click handler
    $customDots.on("click", ".dot", function() {
        var slideIndex = $(this).data("slide");
        $owlCarousel1.trigger("to.owl.carousel", [slideIndex, 600]);
        $owlCarousel2.trigger("to.owl.carousel", [slideIndex, 600]);
        updateActiveDot(slideIndex);
    });

    // Sync dots on carousel change
    $owlCarousel1.on("changed.owl.carousel", function(event) {
        var currentIndex = event.item.index;
        updateActiveDot(currentIndex);
    });
    $owlCarousel2.on("changed.owl.carousel", function(event) {
        var currentIndex = event.item.index;
        updateActiveDot(currentIndex);
    });

    // Next/Previous buttons
    $(".next-btn").click(function() {
        $owlCarousel1.trigger("next.owl.carousel");
    });
    $(".previous-btn").click(function() {
        $owlCarousel1.trigger("prev.owl.carousel");
    });
});



$(".partners-carousel").owlCarousel({
    loop: true,
    nav: false,
    dots: false,
    autoplay: true,
    autoplaySpeed: 3000,
    autoplayTimeout: 3000,
    smartSpeed: 3000,
    margin: 20,
    slideTransition: "linear",
    center: false,
    responsive: {
        0: {
            items: 2,
        },
        640: {
            items: 2,
        },
        768: {
            items: 3,
        },
        1024: {
            items: 3,
        },
    },
});
// Function to set responsive width and height attributes for images with lazy loading and auto-filled alt text
function setResponsiveImgAttributes(img) {
    var imageUrl = img.getAttribute("src");
    var dataSrc = img.getAttribute("data-src"); // Assuming data-src attribute contains the actual image URL
    var tempImg = new Image();
    tempImg.src = imageUrl || dataSrc;
    tempImg.onload = function() {
        var imgWidth = tempImg.width;
        var imgHeight = tempImg.height;
        img.width = imgWidth;
        img.height = imgHeight;
        var fileName = imageUrl.split("/").pop().split(".")[0]; // Extract file name without extension
        img.alt = fileName; // Set alt attribute with the file name
    };
    tempImg.onerror = function() {
        console.error("Error loading image: " + (imageUrl || dataSrc));
    };
    img.loading = "eager"; // Set loading attribute to eager (can use 'lazy' if preferred)
}

// Get all img elements on the page
var imgElements = document.getElementsByTagName("img");
// Loop through all img elements and set responsive attributes with lazy loading and auto-filled alt text
for (let i = 0; i < imgElements.length; i++) {
    setResponsiveImgAttributes(imgElements[i]);
}
window.addEventListener("DOMContentLoaded", (event) => {
    // Select all <a> and <button> elements on the page
    const anchors = document.querySelectorAll("a");
    const buttons = document.querySelectorAll("button");
    // Function to set aria-label for <a> elements
    anchors.forEach((a) => {
        // Check if aria-label is missing
        if (!a.hasAttribute("aria-label")) {
            // If the anchor has text content, use that as aria-label
            if (a.textContent.trim() !== "") {
                a.setAttribute("aria-label", a.textContent.trim());
            } else {
                // If the anchor has no text, you can use the href value as aria-label or fallback to a default label
                const hrefValue = a.getAttribute("href") || "Link";
                a.setAttribute("aria-label", `Link to ${hrefValue}`);
            }
        }
    });
    // Function to set aria-label for <button> elements
    buttons.forEach((button) => {
        // Check if aria-label is missing
        if (!button.hasAttribute("aria-label")) {
            // If the button has text content, use that as aria-label
            if (button.textContent.trim() !== "") {
                button.setAttribute("aria-label", button.textContent.trim());
            } else {
                // Fallback if the button has no text content
                button.setAttribute("aria-label", "Button");
            }
        }
    });
});