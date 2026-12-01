
/* BUILD COST UK - MAIN JAVASCRIPT */

document.addEventListener("DOMContentLoaded", function () {

    console.log("BuildCost UK website loaded successfully.");

    // Smooth navigation
    const navigationLinks = document.querySelectorAll('a[href^="#"]');

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // PATIO COST CALCULATOR

    const calculateButton = document.getElementById("calculate-patio");

    if (calculateButton) {

        calculateButton.addEventListener("click", function () {

            const length = parseFloat(document.getElementById("patio-length").value);
            const width = parseFloat(document.getElementById("patio-width").value);

            const pavingType = document.getElementById("paving-type").value;
            const jointingType = document.getElementById("jointing-type").value;

            const results = document.getElementById("patio-results");

            // Check measurements
            if (!Number.isFinite(length) || !Number.isFinite(width) ||
                length <= 0 || width <= 0) {

                results.innerHTML = `
                    <h3>Check your measurements</h3>
                    <p>Please enter a valid length and width greater than zero.</p>
                `;

                return;
            }

            // Material prices - indicative estimates only
            const pavingPrices = {
                concrete: 25,
                sandstone: 35,
                porcelain: 45
            };

            const jointingPrices = {
                standard: 8,
                brush: 6
            };

            // Calculate quantities
            const area = length * width;
            const wasteArea = area * 1.10;

            // Approximate sub-base quantity:
            // 150mm depth, allowing 10% extra.
            const subBaseTonnes = area * 0.15 * 2 * 1.10;

            // Calculate costs
            const pavingCost = wasteArea * pavingPrices[pavingType];
            const jointingCost = area * jointingPrices[jointingType];
            const subBaseCost = area * 12;

            const totalCost = pavingCost + jointingCost + subBaseCost;

            const money = new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: "GBP"
            });

            // Display results
            results.innerHTML = `
                <h3>Your patio estimate</h3>

                <div class="result-highlight">
                    <span>Estimated materials total</span>
                    <strong>${money.format(totalCost)}</strong>
                </div>

                <h4>Patio measurements</h4>
                <p>Patio area: <strong>${area.toFixed(2)} m²</strong></p>
                <p>Paving to order (including 10% wastage): 
                    <strong>${wasteArea.toFixed(2)} m²</strong></p>

                <h4>Estimated materials</h4>
                <p>Paving: <strong>${money.format(pavingCost)}</strong></p>
                <p>Jointing material: <strong>${money.format(jointingCost)}</strong></p>
                <p>Sub-base: approximately <strong>${subBaseTonnes.toFixed(2)} tonnes</strong></p>
                <p>Sub-base allowance: <strong>${money.format(subBaseCost)}</strong></p>

                <hr>

                <h3>Estimated total: ${money.format(totalCost)}</h3>

                <p class="estimate-note">
                    These are illustrative material estimates, not supplier quotations.
                    Labour, excavation, drainage, edging, delivery and VAT differences
                    may affect your final cost. Sub-base quantity assumes a 150mm
                    compacted depth and an approximate density of 2 tonnes per m³.
                </p>

                <button type="button" class="button primary" onclick="window.print()">
                    Print my estimate
                </button>
            `;

        });

    }

});
