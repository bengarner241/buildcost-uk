
/* BUILD COST UK - MAIN JAVASCRIPT */

document.addEventListener("DOMContentLoaded", function () {
    console.log("BuildCost UK website loaded successfully.");

    // Smooth navigation for website links
    const navigationLinks = document.querySelectorAll('a[href^="#"]');

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (targetId && targetId.length > 1) {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    });
});
