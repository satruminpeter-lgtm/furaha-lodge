
const foods = [

    // =========================
    // BREAKFAST
    // =========================

    {
        id: 1,
        category: "breakfast",
        name: "English Breakfast",
        price: 15,
        image: "breakfast/English Breakfast (1).jpg",
        description: "Eggs, sausages, baked beans, toast, and grilled tomatoes."
    },

    {
        id: 2,
        category: "breakfast",
        name: "Pancakes",
        price: 10,
        image: "breakfast/Pancakes (1).jpg",
        description: "Fluffy pancakes served with maple syrup and fresh fruits."
    },

    {
        id: 3,
        category: "breakfast",
        name: "French Toast",
        price: 12,
        image: "breakfast/Yogurt & Fruits (1).jpg",
        description: "Golden toasted bread topped with honey and fresh berries."
    },

    {
        id: 4,
        category: "breakfast",
        name: "Omelette",
        price: 9,
        image: "breakfast/omelette0.jpg",
        description: "Fresh eggs cooked with cheese, onions, and vegetables."
    },

    {
        id: 5,
        category: "breakfast",
        name: "Scrambled Eggs",
        price: 8,
        image: "breakfast/Scrambled Eggs.jfif",
        description: "Creamy scrambled eggs served with toasted bread."
    },

    {
        id: 6,
        category: "breakfast",
        name: "Fried Eggs",
        price: 7,
        image: "breakfast/Fried Eggs.jpg",
        description: "Perfectly fried eggs served with toast and butter."
    },

    {
        id: 7,
        category: "breakfast",
        name: "Toast & Butter",
        price: 5,
        image: "breakfast/Toast & Butter.jpg",
        description: "Freshly toasted bread served with creamy butter and jam."
    },

    {
        id: 8,
        category: "breakfast",
        name: "Breakfast Sandwich",
        price: 11,
        image: "breakfast/Breakfast Sandwich.jpg",
        description: "Egg, cheese, and sausage sandwich served fresh."
    },

    {
        id: 9,
        category: "breakfast",
        name: "Breakfast Burrito",
        price: 13,
        image: "breakfast/Breakfast Burrito (1).jpg",
        description: "Tortilla filled with eggs, cheese, vegetables, and sausage."
    },

    {
        id: 10,
        category: "breakfast",
        name: "Waffles",
        price: 10,
        image: "breakfast/Waffles (1).jpg",
        description: "Crispy waffles topped with syrup and seasonal fruits."
    },

    {
        id: 11,
        category: "breakfast",
        name: "Cereal & Milk",
        price: 6,
        image: "breakfast/Cereal & Milk (1).jpg",
        description: "Crunchy cereal served with fresh cold milk."
    },

    {
        id: 12,
        category: "breakfast",
        name: "Yogurt & Fruits",
        price: 8,
        image: "breakfast/Yogurt & Fruits (1).jpg",
        description: "Creamy yogurt served with fresh seasonal fruits."
    },

    // =========================
    // LUNCH
    // =========================

    {
        id: 13,
        category: "lunch",
        name: "Beef Burger",
        price: 14,
        image: "lunch/Beef Burger (1).jpg",
        description: "Juicy grilled beef patty served with lettuce, tomato, and fries."
    },

    {
        id: 14,
        category: "lunch",
        name: "Chicken Burger",
        price: 13,
        image: "lunch/Chicken Burger (1).jpg",
        description: "Crispy chicken fillet with fresh vegetables and special sauce."
    },

    {
        id: 15,
        category: "lunch",
        name: "Cheeseburger",
        price: 15,
        image: "lunch/Cheeseburger.jpg",
        description: "Beef burger topped with melted cheese and fresh vegetables."
    },

    {
        id: 16,
        category: "lunch",
        name: "Club Sandwich",
        price: 12,
        image: "lunch/Club Sandwich (1).jpg",
        description: "Triple-layer sandwich with chicken, bacon, lettuce, and tomato."
    },

    {
        id: 17,
        category: "lunch",
        name: "Chicken Wrap",
        price: 11,
        image: "lunch/Chicken Wrap (1).jpg",
        description: "Grilled chicken wrapped with vegetables and creamy dressing."
    },

    {
        id: 18,
        category: "lunch",
        name: "Beef Wrap",
        price: 12,
        image: "lunch/Beef Wrap.jpg",
        description: "Tender beef strips wrapped with fresh vegetables and sauce."
    },

    {
        id: 19,
        category: "lunch",
        name: "Grilled Chicken",
        price: 16,
        image: "lunch/Grilled Chicken.jpg",
        description: "Seasoned chicken breast grilled to perfection and served with vegetables."
    },

    {
        id: 20,
        category: "lunch",
        name: "Fish and Chips",
        price: 15,
        image: "lunch/Fish and Chips (1).jpg",
        description: "Golden fried fish fillet served with crispy French fries."
    },

    {
        id: 21,
        category: "lunch",
        name: "Chicken Alfredo Pasta",
        price: 17,
        image: "lunch/Chicken Alfredo Pasta (1).jpg",
        description: "Creamy Alfredo pasta topped with tender grilled chicken."
    },

    {
        id: 22,
        category: "lunch",
        name: "Spaghetti Bolognese",
        price: 16,
        image: "lunch/Spaghetti Bolognese (1).jpg",
        description: "Classic spaghetti served with rich beef and tomato sauce."
    },

    {
        id: 23,
        category: "lunch",
        name: "Caesar Salad",
        price: 10,
        image: "lunch/Caesar Salad (1).jpg",
        description: "Fresh lettuce, croutons, parmesan cheese, and Caesar dressing."
    },

    {
        id: 24,
        category: "lunch",
        name: "Chicken Salad",
        price: 12,
        image: "lunch/Chicken Salad (1).jpg",
        description: "Fresh mixed greens topped with grilled chicken and dressing."
    },

    // =========================
    // DINNER
    // =========================

    {
        id: 25,
        category: "dinner",
        name: "Grilled Steak",
        price: 25,
        image: "Dinner/Grilled Fish.jpg",
        description: "Premium beef steak grilled to perfection and served with vegetables."
    },

    {
        id: 26,
        category: "dinner",
        name: "BBQ Chicken",
        price: 18,
        image: "Dinner/BBQ Chicken (1).jpg",
        description: "Tender chicken glazed with smoky barbecue sauce and grilled fresh."
    },

    {
        id: 27,
        category: "dinner",
        name: "Roast Chicken",
        price: 17,
        image: "Dinner/Roast Chicken (1).jpg",
        description: "Oven-roasted chicken seasoned with herbs and spices."
    },

    {
        id: 28,
        category: "dinner",
        name: "Lamb Chops",
        price: 28,
        image: "Dinner/Lamb Chops (1).jpg",
        description: "Juicy lamb chops grilled and served with a flavorful sauce."
    },

    {
        id: 29,
        category: "dinner",
        name: "Grilled Fish",
        price: 20,
        image: "Dinner/Grilled Fish.jpg",
        description: "Fresh fish grilled with herbs and served with seasonal vegetables."
    },

    {
        id: 30,
        category: "dinner",
        name: "Seafood Platter",
        price: 30,
        image: "Dinner/Seafood Platter (1).jpg",
        description: "A delicious mix of shrimp, fish, calamari, and seafood specialties."
    },

    {
        id: 31,
        category: "dinner",
        name: "Beef Lasagna",
        price: 19,
        image: "Dinner/Beef Lasagna (1).jpg",
        description: "Layers of pasta, beef sauce, and melted cheese baked to perfection."
    },

    {
        id: 32,
        category: "dinner",
        name: "Chicken Curry",
        price: 18,
        image: "Dinner/Chicken Curry (1).jpg",
        description: "Tender chicken cooked in a rich and aromatic curry sauce."
    },

    {
        id: 33,
        category: "dinner",
        name: "Fried Rice",
        price: 15,
        image: "Dinner/Fried Rice (1).jpg",
        description: "Flavorful rice stir-fried with vegetables, eggs, and seasonings."
    },

    {
        id: 34,
        category: "dinner",
        name: "Chicken Teriyaki",
        price: 19,
        image: "Dinner/Chicken Teriyaki (1).jpg",
        description: "Grilled chicken glazed with sweet and savory teriyaki sauce."
    },

    {
        id: 35,
        category: "dinner",
        name: "Beef Stir Fry",
        price: 20,
        image: "Dinner/Beef Stir Fry (1).jpg",
        description: "Tender beef strips stir-fried with colorful vegetables and sauce."
    },

    // =========================
    // VEGETARIAN
    // =========================

    {
        id: 36,
        category: "vegetarian",
        name: "Vegetable Pasta",
        price: 14,
        image: "Vegetarian/Vegetable Pasta (1).jpg",
        description: "Fresh pasta tossed with seasonal vegetables and a light tomato sauce."
    },

    {
        id: 37,
        category: "vegetarian",
        name: "Cheese Pizza",
        price: 16,
        image: "Vegetarian/Cheese Pizza (1).jpg",
        description: "Classic pizza topped with rich mozzarella cheese and tomato sauce."
    },

    {
        id: 38,
        category: "vegetarian",
        name: "Mushroom Pizza",
        price: 17,
        image: "Vegetarian/Mushroom Pizza (1).jpg",
        description: "Stone-baked pizza topped with fresh mushrooms and melted cheese."
    },

    {
        id: 39,
        category: "vegetarian",
        name: "Vegetable Fried Rice",
        price: 12,
        image: "Vegetarian/Vegetable Fried Rice (1).jpg",
        description: "Rice stir-fried with mixed vegetables and flavorful seasonings."
    },

    {
        id: 40,
        category: "vegetarian",
        name: "Greek Salad",
        price: 11,
        image: "Vegetarian/Greek Salad (1).jpg",
        description: "Fresh tomatoes, cucumbers, olives, onions, and feta cheese."
    },

    {
        id: 41,
        category: "vegetarian",
        name: "Vegetarian Caesar Salad",
        price: 10,
        image: "Vegetarian/Caesar Salad (Vegetarian) (1).jpg",
        description: "Crisp lettuce, croutons, parmesan cheese, and creamy Caesar dressing."
    },

    {
        id: 42,
        category: "vegetarian",
        name: "Vegetable Curry",
        price: 13,
        image: "Vegetarian/Vegetable Curry (1).jpg",
        description: "Mixed vegetables cooked in a rich and aromatic curry sauce."
    },

    {
        id: 43,
        category: "vegetarian",
        name: "Grilled Vegetables",
        price: 12,
        image: "Vegetarian/Grilled Vegetables (1).jpg",
        description: "Fresh seasonal vegetables grilled and seasoned with herbs."
    },

    {
        id: 44,
        category: "vegetarian",
        name: "Veggie Burger",
        price: 15,
        image: "Vegetarian/Veggie Burger (1).jpg",
        description: "Plant-based burger served with fresh vegetables and fries."
    },

    {
        id: 45,
        category: "vegetarian",
        name: "Spinach & Cheese Lasagna",
        price: 18,
        image: "Vegetarian/Spinach & Cheese Lasagna (1).jpg",
        description: "Layers of pasta, spinach, and cheese baked until golden brown."
    },

    {
        id: 46,
        category: "vegetarian",
        name: "Stuffed Bell Peppers",
        price: 14,
        image: "Vegetarian/Stuffed Bell Peppers (2).jpg",
        description: "Bell peppers stuffed with rice, vegetables, and herbs."
    },

    {
        id: 47,
        category: "vegetarian",
        name: "Vegetable Wrap",
        price: 11,
        image: "Vegetarian/Vegetable Wrap (2).jpg",
        description: "Fresh vegetables wrapped in a soft tortilla with a light dressing."
    }

];