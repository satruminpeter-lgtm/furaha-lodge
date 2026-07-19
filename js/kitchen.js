const ordersContainer = document.getElementById("ordersContainer");
const emptyState = document.getElementById("emptyState");


const sidebar =
document.getElementById("sidebar");

const overlay =
document.querySelector(".sidebar-overlay");

const toggle =
document.querySelector(".menu-toggle");

toggle.addEventListener("click",()=>{

sidebar.classList.toggle("show");

overlay.classList.toggle("show");

});

overlay.addEventListener("click",()=>{

sidebar.classList.remove("show");

overlay.classList.remove("show");

});

document.getElementById("logoutBtn").onclick=function(){

localStorage.removeItem("loggedUser");

window.location.href="login.html";

}
//load the order
let orders = JSON.parse(localStorage.getItem("orders")) || [];

//display today's date
document.getElementById("todayDate").textContent = new Date().toLocaleDateString(
    "en-US",
    {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }
);

// create order card
function createOrderCard(order){

return `

<div class="col-lg-6">

<div class="order-card animate__animated animate__fadeIn">

<div class="order-top">

<div>

<div class="order-id">

${order.orderNumber}

</div>

<div class="order-time">

${new Date(order.createdAt).toLocaleTimeString()}

</div>

</div>

<span class="badge bg-warning">

${order.paymentStatus}

</span>

</div>

<div class="order-info">

<p>

<strong>Customer:</strong>

${order.customer?.name || "Unknown"}

</p>

<p>
<strong>Table:</strong>
${order.customer?.table || "-"}
</p>

<p>

<strong>Phone:</strong>

${order.customer?.phone || "-"}

</p>

<p>

<strong>Total:</strong>

TZS ${order.total.toLocaleString()}

</p>

</div>

<div class="order-items">

<ul>

${order.items.map(item=>`

<li>

${item.quantity} ×

${item.name}

</li>

`).join("")}

</ul>

</div>

<div class="order-footer">

<button
class="btn-accept"
onclick="updateStatus(${order.id},'Accepted')">

Accept

</button>

<button
class="btn-preparing"
onclick="updateStatus(${order.id},'Preparing')">

Preparing

</button>

<button
class="btn-ready"
onclick="updateStatus(${order.id},'Ready')">

Ready

</button>

</div>

</div>

</div>

`;

}
// Render Orders
function renderOrders(){

orders =
JSON.parse(localStorage.getItem("orders")) || [];

ordersContainer.innerHTML="";

if(orders.length===0){

emptyState.classList.remove("d-none");

return;

}

emptyState.classList.add("d-none");

orders.forEach(order=>{

ordersContainer.innerHTML+=
createOrderCard(order);

});

updateStatistics();

}
// update status
function updateStatus(id,status){

const order=
orders.find(order=>order.id==id);

if(!order) return;

order.paymentStatus=status;

order.updatedAt=
new Date().toISOString();

localStorage.setItem(

"orders",

JSON.stringify(orders)

);

renderOrders();

}
// dashboard statistics
function updateStatistics(){

const pending=

orders.filter(

o=>o.paymentStatus==="Pending"

).length;

const preparing=

orders.filter(

o=>o.paymentStatus==="Preparing"

).length;

const ready=

orders.filter(

o=>o.paymentStatus==="Ready"

).length;

document.getElementById("pendingCount").textContent=
pending;

document.getElementById("pendingNumber").textContent=
pending;

document.getElementById("preparingCount").textContent=
preparing;

document.getElementById("preparingNumber").textContent=
preparing;

document.getElementById("readyCount").textContent=
ready;

document.getElementById("readyNumber").textContent=
ready;

}
//auto refresh 
setInterval(()=>{
    renderOrders();
},3000);