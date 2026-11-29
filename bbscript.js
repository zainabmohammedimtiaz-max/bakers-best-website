
// Baker's Best - Order Price Calculator

// Product prices in AED
const prices = {
    chococake: 22,
    fruitcake: 65,
    smorecookie: 11,
    bluemuffin: 13,
    brownie: 8.50
};


// Delivery fees based on location
const deliveryFees = {
    sharjah: 1,
    dubai: 1.50,
    abu: 2,
    ajman: 2.50,
    ras: 2,
    fuj: 3,
    uaq: 3
};


// Get the order form
const orderForm = document.getElementById("orderForm");


// Listen for form submission
orderForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();


    // Get product quantities
    const quantities = {
        chococake: Number(document.getElementById("chococake").value),
        fruitcake: Number(document.getElementById("fruitcake").value),
        smorecookie: Number(document.getElementById("smorecookie").value),
        bluemuffin: Number(document.getElementById("bluemuffin").value),
        brownie: Number(document.getElementById("brownie").value)
    };


    // Validate quantities
    for (const product in quantities) {

        if (
            !Number.isInteger(quantities[product]) ||
            quantities[product] < 0
        ) {
            document.getElementById("Result").innerHTML =
                "<p style='color:red;'>Please enter a valid whole number.</p>";

            return;
        }

    }


    // Calculate individual product costs
    const chocolateTotal = quantities.chococake * prices.chococake;

    const fruitTotal = quantities.fruitcake * prices.fruitcake;

    const cookieTotal = quantities.smorecookie * prices.smorecookie;

    const muffinTotal = quantities.bluemuffin * prices.bluemuffin;

    const brownieTotal = quantities.brownie * prices.brownie;


    // Calculate subtotal
    const subtotal =
        chocolateTotal +
        fruitTotal +
        cookieTotal +
        muffinTotal +
        brownieTotal;


    // Get selected delivery location
    const location = document.getElementById("loc").value;


    // Calculate delivery fee
    const shipping = deliveryFees[location];


    // Calculate final total
    const grandTotal = subtotal + shipping;


    // Check if at least one product was ordered
    if (subtotal === 0) {

        document.getElementById("Result").innerHTML =
            "<p style='color:red;'>Please select at least one product before submitting your order.</p>";

        return;
    }


    // Display order summary
    document.getElementById("Result").innerHTML = `

        <hr>

        <h2>Order Summary</h2>

        <p>Chocolate Cakes: ${quantities.chococake} x 22 AED = ${chocolateTotal.toFixed(2)} AED</p>

        <p>Fruit Cakes: ${quantities.fruitcake} x 65 AED = ${fruitTotal.toFixed(2)} AED</p>

        <p>S'mores Cookies: ${quantities.smorecookie} x 11 AED = ${cookieTotal.toFixed(2)} AED</p>

        <p>Blueberry Muffins: ${quantities.bluemuffin} x 13 AED = ${muffinTotal.toFixed(2)} AED</p>

        <p>Fudgy Brownies: ${quantities.brownie} x 8.50 AED = ${brownieTotal.toFixed(2)} AED</p>

        <hr>

        <p><strong>Subtotal: ${subtotal.toFixed(2)} AED</strong></p>

        <p><strong>Shipping Fee: ${shipping.toFixed(2)} AED</strong></p>

        <hr>

        <h3 style="color:#783A4D;">
            Grand Total: ${grandTotal.toFixed(2)} AED
        </h3>

        <p>Thank you for choosing Baker's Best!</p>

    `;

});
