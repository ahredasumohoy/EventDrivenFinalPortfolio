
// Learning Journey Button
const journeyBtn = document.getElementById("journeyBtn");
const journeyMessage = document.getElementById("journeyMessage");

if (journeyBtn && journeyMessage) {
    journeyBtn.addEventListener("click", function () {

        journeyMessage.hidden = !journeyMessage.hidden;

        if (journeyMessage.hidden) {
            journeyBtn.textContent = "Read My Learning Journey";
        } else {
            journeyBtn.textContent = "Read Less";
        }

    });
}

// Back to Top Button
const backToTop = document.getElementById("backToTop");

if (backToTop) {

    // Show button after scrolling down
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    // Return to the top when clicked
    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
