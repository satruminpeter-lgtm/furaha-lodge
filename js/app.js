// Get HTML elements
const foodContainer = document.getElementById("foodContainer");

const searchInput = document.getElementById("searchInput");

const categoryButtons =
    document.querySelectorAll(".category-btn");

// create food cards
function createFoodCard(food){

    return `

    <div class="col-12 col-sm-6 col-lg-4 mb-4">

        <div class="card food-card h-100">

            <div class="card-image">

                <img
                    src="${food.image}"
                    alt="${food.name}">

                <button class="favorite-btn">

                    <i class="fa-regular fa-heart"></i>

                </button>

                <span class="food-category">

                    ${food.category}

                </span>

            </div>

            <div class="card-body">

                <h5 class="food-title">

                    ${food.name}

                </h5>

                <p class="food-description">

                    ${food.description}

                </p>

            </div>

            <div class="card-footer">

                <div>

                    <small class="price-label">

                        Starting From

                    </small>

                    <div class="price">

                        TZS ${food.price.toLocaleString()}

                    </div>

                </div>

                <button
                    class="add-cart-btn"
                    data-id="${food.id}">

                    <i class="fa-solid fa-cart-plus"></i>

                    Order

                </button>

            </div>

        </div>

    </div>

    `;

}

// render food
function renderFoods(foodList) {

    foodContainer.innerHTML =
        foodList.map(createFoodCard).join("");

}
// show all food initially
renderFoods(foods);
// filtering
function filterFoods(category) {

    if (category === "all") {

        renderFoods(foods);

        initializeSwiper();

        return;
    }

    const filteredFoods =
        foods.filter(food =>
            food.category === category
        );

    renderFoods(filteredFoods);

    initializeSwiper();

}
// sidebar event
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category =
            button.dataset.category;

        filterFoods(category);

    });

});
// active side bar
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category =
            button.dataset.category;

        filterFoods(category);

    });

});
// searcj filtering
searchInput.addEventListener("input", () => {

    const keyword =
        searchInput.value.toLowerCase();

    const searchedFoods =
        foods.filter(food =>

            food.name
                .toLowerCase()
                .includes(keyword)

        );

    renderFoods(searchedFoods);

    initializeSwiper();

});
// swiper initialization
// let swiper;
// function initializeSwiper() {

//     if (swiper) {

//         swiper.destroy(true, true);

//     }

//     swiper = new Swiper(".foodSwiper", {

//         slidesPerView: 3,

//         spaceBetween: 25,


//         loop: false,
//         autoplay: {
//             delay: 3000,
//             disableOnInteraction: false
//         },

//         pagination: {

//             el: ".swiper-pagination",

//             clickable: true
//         },

//         grid: {

//             rows: 2,

//             fill: "row"
//         },

//         breakpoints: {

//             0: {

//                 slidesPerView: 1,

//                 grid: {

//                     rows: 1
//                 }
//             },

//             768: {

//                 slidesPerView: 2,

//                 grid: {

//                     rows: 2
//                 }
//             },

//             1200: {

//                 slidesPerView: 3,

//                 grid: {

//                     rows: 2
//                 }
//             }
//         }

//     });

// }

// =========================
// CART SYSTEM
// =========================

const orderBar =
    document.getElementById("orderBar");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

// UPDATE CART DISPLAY
function updateCartBar() {

    if (cart.length === 0) {

        orderBar.classList.remove("show");

        return;
    }

    orderBar.classList.add("show");

    const totalItems =
        cart.reduce(

            (sum, item) =>
                sum + item.quantity,

            0
        );

    const totalAmount =
        cart.reduce(

            (sum, item) =>

                sum +
                (item.price * item.quantity),

            0
        );

    cartCount.textContent =
        totalItems;

    cartTotal.textContent =
        totalAmount.toLocaleString();
}
// ADD FOOD TO CART
function addToCart(id) {

    const selectedFood =
        foods.find(

            food => food.id == id
        );

    if (!selectedFood) return;

    const existingItem =
        cart.find(

            item => item.id == id
        );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...selectedFood,

            quantity: 1

        });

    }

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    updateCartBar();

}
// 

// LISTEN FOR ORDER BUTTON CLICK
foodContainer.addEventListener(

    "click",

    (e) => {

        if (

            e.target.classList.contains(
                "add-cart-btn"
            )

        ) {

            const id =
                e.target.dataset.id;

            addToCart(id);

        }

    }

);
updateCartBar();
renderFoods(foods);

// initializeSwiper();