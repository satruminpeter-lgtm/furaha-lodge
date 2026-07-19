// Get Cart Data
const orderItems = document.getElementById("orderItems");

const grandTotal = document.getElementById("grandTotal");

const paymentButtons = document.querySelectorAll(".payment-btn");
const placeOrderBtn = document.getElementById("placeOrderBtn");

// customer information
const customerName = document.getElementById("customerName");
const tableNumber = document.getElementById("tableNumber");
const customerPhone = document.getElementById("customerPhone");
const customerEmail = document.getElementById("customerEmail");
const customerNote = document.getElementById("customerNote");

let selectedPayment = "mpesa";

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];
// render items
function renderCart() {

    orderItems.innerHTML = "";

    if (cart.length === 0) {

        orderItems.innerHTML = `

            <div class="empty-cart">

                <h4>Your cart is empty</h4>

                <p>
                    Add some delicious meals.
                </p>

            </div>

        `;

        grandTotal.textContent = "TZS 0";

        return;
    }

    cart.forEach(item => {

        orderItems.innerHTML += createCartItem(item);

    });

    updateGrandTotal();

}
// create cart item
function createCartItem(item) {

    return `

    <div class="order-item">

        <div class="item-info">

            <img
                src="${item.image}"
                alt="${item.name}">

            <div>

                <div class="item-name">

                    ${item.name}

                </div>

            </div>

        </div>

        <div class="item-price">

            TZS ${item.price.toLocaleString()}

        </div>

        <div class="quantity-box">

            <button
                class="qty-btn minus-btn"
                data-id="${item.id}">

                -

            </button>

            <span class="qty-value">

                ${item.quantity}

            </span>

            <button
                class="qty-btn plus-btn"
                data-id="${item.id}">

                +

            </button>

        </div>

        <div class="item-total">

            TZS ${(item.price * item.quantity)
            .toLocaleString()}

        </div>

        <button
            class="delete-btn"
            data-id="${item.id}">

            <i class="fa-solid fa-trash"></i>

        </button>

    </div>

    `;
}
// calculate grand total
function updateGrandTotal() {

    const total = cart.reduce(

        (sum, item) =>

            sum + (item.price * item.quantity),

        0

    );

    grandTotal.textContent =
        `TZS ${total.toLocaleString()}`;

}
// increase quantity
function increaseQuantity(id) {

    const item = cart.find(

        food => food.id == id

    );

    if (item) {

        item.quantity++;

    }

    saveCart();

}
// Decrease Quantity
function decreaseQuantity(id) {

    const item = cart.find(

        food => food.id == id

    );

    if (!item) return;

    if (item.quantity > 1) {

        item.quantity--;

    }

    saveCart();

}
// delete item
function deleteItem(id) {

    cart = cart.filter(

        item => item.id != id

    );

    saveCart();

}
// save cart
function saveCart() {

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    renderCart();

}
// event delegation
orderItems.addEventListener(

    "click",

    (e) => {

        const id =
            e.target.dataset.id ||
            e.target.closest("[data-id]")?.dataset.id;

        if (!id) return;

        if (

            e.target.classList.contains("plus-btn")

        ) {

            increaseQuantity(id);

        }

        if (

            e.target.classList.contains("minus-btn")

        ) {

            decreaseQuantity(id);

        }

        if (

            e.target.closest(".delete-btn")

        ) {

            deleteItem(id);

        }

    }

);
// payment selection
paymentButtons.forEach(btn => {

    btn.addEventListener(

        "click",

        () => {

            paymentButtons.forEach(

                button =>

                    button.classList.remove("active")

            );

            btn.classList.add("active");

            selectedPayment =
                btn.dataset.payment;

        }

    );

});
// place order
placeOrderBtn.addEventListener(

    "click",

    () => {

        if (cart.length === 0) {
            alert("Please cart is empty");
            return;
        }
        //customer validation
        if (customerName.value.trim() === "") {
            alert("Please enter your full name");
            customerName.focus();
            return;
        }
        if (tableNumber.value === "") {
            alert("Please select your table number.");
            tableNumber.focus();
            return;
        }

        if (customerEmail.value === "" && customerPhone.value === "") {
            alert("Please provide either an email address or a phone number (or both) for feedback.");
            customerEmail.focus();
            return false;
        }

        //    create order

        const orderId = Date.now();
        const order = {
            id: orderId,
            orderNumber: "ORD" + String(orderId).slice(-5),

            customer: {
                name: customerName.value.trim(),
                table: tableNumber.value,
                phone: customerPhone.value.trim(),
                email: customerEmail.value.trim(),
                note: customerNote.value.trim()
            },
            items: [...cart],
            total: cart.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
            ),
            paymentMethod: selectedPayment,

            paymentStatus: "Pending",

            status: "Pending",

            estimatedTime: 20,

            chef: "",
            createdAt: new Date().toISOString(),
            updateAt: new Date().toISOString()
        };

        const orders =

            JSON.parse(
                localStorage.getItem("orders")
            ) || [];

        orders.push(order);

        localStorage.setItem(

            "orders",

            JSON.stringify(orders)

        );
        // remove cart
        localStorage.removeItem("cart");

        cart = [];
        //clear form
        customerName.value = "";
        tableNumber.value = "";
        customerPhone.value = "";
        customerEmail.value = "";
        customerNote.value = "";

        alert(
            `Order ${order.orderNumber} placed successfully!`
        );

        // Return to menu
        window.location.href = "index1.html"
    }

);
renderCart();

// ✅ Build the Kitchen Dashboard to read and manage those orders.
// ✅ Build the Admin Dashboard for managing menu items, orders, and reports.
// ✅ Integrate the Spring Boot backend and replace localStorage with a database.
// ✅ Add email/SMS notifications when an order is marked Ready.