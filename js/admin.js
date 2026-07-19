
// =============================
// LOCAL STORAGE
// =============================



let orders =
    JSON.parse(localStorage.getItem("orders")) || [];
// =============================
// ELEMENTS
// =============================

const pageTitle =
    document.getElementById("pageTitle");

const pageContent =
    document.getElementById("pageContent");

const addFoodBtn =
    document.getElementById("addFoodBtn");

const foodCount =
    document.getElementById("foodCount");

const orderCount =
    document.getElementById("orderCount");

const pendingCount =
    document.getElementById("pendingCount");

const revenue =
    document.getElementById("revenue");

const sidebarItems =
    document.querySelectorAll(".sidebar li");

const sidebar = document.querySelector(".sidebar");

const overlay = document.querySelector(".sidebar-overlay");

const toggle = document.querySelector(".menu-toggle");

if (toggle) {

    toggle.addEventListener("click", () => {

        sidebar.classList.add("show");

        overlay.classList.add("show");

    });

}

if (overlay) {

    overlay.addEventListener("click", () => {

        sidebar.classList.remove("show");

        overlay.classList.remove("show");

    });

}


document.getElementById("logoutBtn").addEventListener("click", () => {

    localStorage.removeItem("loggedUser");

    window.location.href = "login.html";

});


function updateDashboard() {

    foodCount.textContent =
        foods.length;

    orderCount.textContent =
        orders.length;

    const pending =
        orders.filter(

            order => order.paymentStatus === "Pending"

        );

    pendingCount.textContent =
        pending.length;

    const totalRevenue =
        orders.reduce(

            (sum, order) => sum + order.total,

            0

        );

    revenue.textContent =
        "TZS " + totalRevenue.toLocaleString();

}


sidebarItems.forEach(item => {

    item.addEventListener(

        "click",

        () => {

            sidebarItems.forEach(

                li => li.classList.remove("active")



            );

            item.classList.add("active");

            if (window.innerWidth < 992) {

                sidebar.classList.remove("show");

                overlay.classList.remove("show");

            }

            const page =
                item.dataset.page;

            if (page === "dashboard") {

                loadDashboard();

            }

            if (page === "foods") {

                loadFoods();

            }

            if (page === "orders") {

                loadOrders();

            }

            if (page === "reports") {

                loadReports();

            }

        }

    );

});
// dashboard page
function loadDashboard() {

    pageTitle.textContent =
        "Dashboard";

    addFoodBtn.style.display =
        "none";

    pageContent.innerHTML = `

        <div class="welcome-card">

            <h3>

                Welcome Admin

            </h3>

            <p>

                Manage foods, monitor customer
                orders and track restaurant
                performance.

            </p>

        </div>

    `;

}
// foods page
function loadFoods() {

    pageTitle.textContent =
        "Food Menu";

    addFoodBtn.style.display =
        "inline-block";

    let html = `

    <div class="table-responsive">

    <table class="table table-hover align-middle">

    <thead>

    <tr>

        <th>Image</th>

        <th>Name</th>

        <th>Category</th>

        <th>Price</th>

        <th>Actions</th>

    </tr>

    </thead>

    <tbody>

    `;

    foods.forEach(food => {

        html += `

        <tr>

        <td>

        <img src="${food.image}"
             width="70">

        </td>

        <td>

        ${food.name}

        </td>

        <td>

        ${food.category}

        </td>

        <td>

        TZS ${food.price}

        </td>

        <td>

        <button

        class="btn btn-warning btn-sm edit-btn"

        data-id="${food.id}">

        Edit

        </button>

        <button

        class="btn btn-danger btn-sm delete-btn"

        data-id="${food.id}">

        Delete

        </button>

        </td>

        </tr>

        `;

    });

    html += `

    </tbody>

    </table>

    </div>

    `;

    pageContent.innerHTML =
        html;

}
// order page
function loadOrders() {

    pageTitle.textContent =
        "Customer Orders";

    addFoodBtn.style.display =
        "none";

    let html = "";

    orders.forEach(order => {

        html += `

        <div class="card shadow-sm mb-3">

            <div class="card-body">

            <h5>

            ${order.orderNumber}

            </h5>

            <p>

            Customer:
            ${order.customer.name}

            </p>

            <p>

            Table:
            ${order.customer.table}

            </p>

            <p>

            Payment:
            ${order.paymentMethod}

            </p>

            <p>

            Total:
            TZS ${order.total}

            </p>

            <span

            class="badge bg-warning">

            ${order.paymentStatus}

            </span>

            </div>

        </div>

        `;

    });

    pageContent.innerHTML =
        html;

}

// reports page
function loadReports() {

    pageTitle.textContent =
        "Reports";

    addFoodBtn.style.display =
        "none";

    const revenueTotal =
        orders.reduce(

            (sum, o) => sum + o.total,

            0

        );

    pageContent.innerHTML = `

    <div class="row">

        <div class="col-md-4">

            <div class="report-box">

                <h2>

                ${foods.length}

                </h2>

                <p>

                Foods

                </p>

            </div>

        </div>

        <div class="col-md-4">

            <div class="report-box">

                <h2>

                ${orders.length}

                </h2>

                <p>

                Orders

                </p>

            </div>

        </div>

        <div class="col-md-4">

            <div class="report-box">

                <h2>

                TZS ${revenueTotal.toLocaleString()}

                </h2>

                <p>

                Revenue

                </p>

            </div>

        </div>

    </div>

    `;

}
// save data
function saveFoods() {

    localStorage.setItem(

        "foods",

        JSON.stringify(foods)

    );

    updateDashboard();

}
updateDashboard();