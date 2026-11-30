// Baker's Best - order page
// Product names and prices live in order.html (data-name / data-price on each
// .order-row), so adding or changing a product only means editing the HTML.

const deliveryFees = {
    sharjah: 1,
    dubai: 1.50,
    abu: 2,
    ajman: 2.50,
    ras: 2,
    fuj: 3,
    uaq: 3
};

const MAX_QTY = 99;

const form = document.getElementById("orderForm");
const result = document.getElementById("Result");
const liveTotal = document.getElementById("liveTotal");
const locSelect = document.getElementById("loc");
const locDesc = document.getElementById("loc_desc");
const rows = Array.from(form.querySelectorAll(".order-row"));

const aed = (amount) => amount.toFixed(2) + " AED";

const escapeHTML = (text) =>
    text.replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));

// Reads every row once and returns everything needed to show the order.
function readOrder() {
    const lines = [];
    let valid = true;
    let items = 0;
    let subtotal = 0;

    for (const row of rows) {
        const input = row.querySelector(".qty");
        const qty = input.value.trim() === "" ? 0 : Number(input.value);
        const ok = Number.isInteger(qty) && qty >= 0 && qty <= MAX_QTY;

        input.setAttribute("aria-invalid", String(!ok));
        row.classList.toggle("has-qty", ok && qty > 0);

        if (!ok) {
            valid = false;
            continue;
        }
        if (qty > 0) {
            const price = Number(row.dataset.price);
            lines.push({ name: row.dataset.name, qty, total: qty * price });
            items += qty;
            subtotal += qty * price;
        }
    }

    const shipping = deliveryFees[locSelect.value];
    const total = subtotal + (items > 0 ? shipping : 0);
    return { lines, valid, items, subtotal, shipping, total };
}

function showResult(order, confirmed) {
    if (!order.valid) {
        result.innerHTML =
            '<p class="result-message">Please enter whole numbers between 0 and ' + MAX_QTY + ".</p>";
        return;
    }

    if (order.items === 0) {
        result.innerHTML = confirmed
            ? '<p class="result-message">Please select at least one product before confirming your order.</p>'
            : "";
        return;
    }

    const lineHTML = order.lines.map((line) =>
        '<div class="result-line"><span>' + line.qty + " × " + escapeHTML(line.name) +
        "</span><span>" + aed(line.total) + "</span></div>"
    ).join("");

    const place = locSelect.options[locSelect.selectedIndex].text.split(" — ")[0];
    const details = locDesc.value.trim();
    const delivery = "Delivering to: " + escapeHTML(place) +
        (details ? " (" + escapeHTML(details) + ")" : "");

    result.innerHTML =
        '<h3 class="result-heading">' + (confirmed ? "Order summary" : "Your order so far") + "</h3>" +
        lineHTML +
        '<div class="result-line"><span>Subtotal</span><span>' + aed(order.subtotal) + "</span></div>" +
        '<div class="result-line"><span>Delivery fee</span><span>' + aed(order.shipping) + "</span></div>" +
        '<div class="result-total"><span>Grand total</span><span>' + aed(order.total) + "</span></div>" +
        (confirmed
            ? '<p class="result-delivery">' + delivery + "</p>" +
              '<p class="result-thanks">Thank you for choosing Baker\'s Best!</p>'
            : "");
}

// Refreshes the running total and the live summary.
function update() {
    const order = readOrder();
    liveTotal.textContent =
        order.items + (order.items === 1 ? " ITEM" : " ITEMS") + " · " + aed(order.subtotal);
    showResult(order, false);
    return order;
}

// Typing a quantity
form.addEventListener("input", (event) => {
    if (event.target.matches(".qty")) update();
});

// Changing the delivery location
locSelect.addEventListener("change", update);

// + and - buttons (one listener for all rows)
form.addEventListener("click", (event) => {
    const button = event.target.closest(".step");
    if (!button) return;

    const input = button.parentElement.querySelector(".qty");
    const current = Math.trunc(Number(input.value)) || 0;
    input.value = Math.min(MAX_QTY, Math.max(0, current + Number(button.dataset.step)));
    update();
});

// Confirm order
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const order = update();
    showResult(order, true);
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Browsers can restore old values when you come back to the page
update();
