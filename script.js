
// INITIAL PRODUCT DATA

const defaultProducts = [
    {
        id: 1,
        name: "Watercolor Paint Set",
        category: "Painting",
        price: 250,
        condition: "Good",
        type: "Sale",
        description: "A beautiful watercolor set with multiple shades.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600",
        seller: "Priya",
        email: "priya@example.com"
    },

    {
        id: 2,
        name: "Drawing Pencils",
        category: "Drawing",
        price: 120,
        condition: "Like New",
        type: "Sale",
        description: "Complete set of sketching pencils.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600",
        seller: "Rahul",
        email: "rahul@example.com"
    },

    {
        id: 3,
        name: "Acrylic Paints",
        category: "Painting",
        price: 300,
        condition: "Good",
        type: "Exchange",
        description: "Acrylic colors. Looking to exchange for canvas.",
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600",
        seller: "Ananya",
        email: "ananya@example.com"
    },

    {
        id: 4,
        name: "Craft Paper Collection",
        category: "Craft",
        price: 100,
        condition: "New",
        type: "Sale",
        description: "Colorful sheets for creative projects.",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600",
        seller: "Sneha",
        email: "sneha@example.com"
    },

    {
        id: 5,
        name: "Old Art Brushes",
        category: "Painting",
        price: 0,
        condition: "Used",
        type: "Donation",
        description: "Giving away unused art brushes.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600",
        seller: "Amit",
        email: "amit@example.com"
    },

    {
        id: 6,
        name: "Sketchbook",
        category: "Drawing",
        price: 180,
        condition: "Like New",
        type: "Sale",
        description: "Almost unused sketchbook.",
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600",
        seller: "Riya",
        email: "riya@example.com"
    }
];


// LOCAL STORAGE

let products = JSON.parse(localStorage.getItem("artProducts"));

if (!Array.isArray(products)) {
    products = defaultProducts;
}

let cart = JSON.parse(localStorage.getItem("artCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("artWishlist")) || [];

let currentCategory = "All";

function saveData() {
    localStorage.setItem("artProducts", JSON.stringify(products));
    localStorage.setItem("artCart", JSON.stringify(cart));
    localStorage.setItem("artWishlist", JSON.stringify(wishlist));
}


// DISPLAY PRODUCTS

function displayProducts(items = products) {

    const container = document.getElementById("productContainer");

    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML =
            '<p class="empty-message">No products found. Try another search!</p>';
        return;
    }

    items.forEach(product => {

        const isWishlisted = wishlist.includes(product.id);

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.onerror = () => {
            image.src = "https://placehold.co/600x400?text=Art+Supply";
        };

        const info = document.createElement("div");
        info.className = "product-info";

        const title = document.createElement("h3");
        title.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + product.category;

        const condition = document.createElement("p");
        condition.textContent = "Condition: " + product.condition;

        const type = document.createElement("span");
        type.className = "product-type";
        type.textContent = product.type;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("div");
        price.className = "price";
        price.textContent = product.price === 0
            ? "FREE"
            : "₹" + product.price;

        const seller = document.createElement("p");
        seller.textContent = "Seller: " + product.seller;

        const actions = document.createElement("div");
        actions.className = "product-actions";

        const wishlistButton = document.createElement("button");
        wishlistButton.className = "wishlist";
        wishlistButton.textContent = isWishlisted ? "♥" : "♡";
        wishlistButton.setAttribute("aria-label", "Toggle wishlist");
        wishlistButton.onclick = () => toggleWishlist(product.id);

        const cartButton = document.createElement("button");

        cartButton.textContent =
            product.type === "Exchange"
            ? "Contact for Exchange"
            : product.type === "Donation"
            ? "Claim Item"
            : "Add to Cart";

        cartButton.onclick = () => {
            if (product.type !== "Sale") {
                contactSeller(product.id);
            } else {
                addToCart(product.id);
            }
        };

        actions.append(wishlistButton, cartButton);

        info.append(
            type,
            title,
            category,
            condition,
            description,
            price,
            seller,
            actions
        );

        card.append(image, info);

        container.appendChild(card);

    });

    updateCartCount();
}


// SEARCH PRODUCTS

function searchProducts() {

    const query = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);

        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filtered);
}


// FILTER CATEGORY

function filterCategory(category) {

    currentCategory = category;

    applyFilters();

}


// APPLY ALL FILTERS

function applyFilters() {

    const condition =
        document.getElementById("conditionFilter").value;

    const sort =
        document.getElementById("sortFilter").value;

    const query =
        document.getElementById("searchInput").value.toLowerCase();

    let filtered = products.filter(product => {

        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        const matchesCondition =
            condition === "All" ||
            product.condition === condition;

        const matchesSearch =
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);

        return matchesCategory &&
               matchesCondition &&
               matchesSearch;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}


// SELL PRODUCT MODAL

function openSellForm() {
    document.getElementById("sellModal").style.display = "flex";
}

function closeSellForm() {
    document.getElementById("sellModal").style.display = "none";
}


// ADD NEW PRODUCT

document.getElementById("sellForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const price = Number(document.getElementById("productPrice").value);
    const condition = document.getElementById("productCondition").value;
    const type = document.getElementById("productType").value;
    const image = document.getElementById("productImage").value.trim();
    const description = document.getElementById("productDescription").value.trim();
    const seller = document.getElementById("sellerName").value.trim();
    const email = document.getElementById("sellerEmail").value.trim();

    if (
        !name || !category || !Number.isFinite(price) ||
        price < 0 || !condition || !type ||
        !description || !seller || !email
    ) {
        alert("Please enter valid product details.");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name,
        category,
        price,
        condition,
        type,
        image: image || "https://placehold.co/600x400?text=Art+Supply",
        description,
        seller,
        email
    };

    products.unshift(newProduct);

    saveData();

    displayProducts();

    this.reset();

    closeSellForm();

    alert("Your product has been listed successfully!");

});


// WISHLIST

function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

        alert("Removed from wishlist.");

    } else {

        wishlist.push(id);

        alert("Added to wishlist!");

    }

    saveData();
    applyFilters();

}


// CART

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1
        });
    }

    saveData();

    updateCartCount();

    alert("Product added to cart!");
}


function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cart-count").textContent = count;
}


function showCart() {

    document.getElementById("cartModal").style.display = "flex";

    displayCart();

}


function closeCart() {

    document.getElementById("cartModal").style.display = "none";

}


function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    }

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product || product.type !== "Sale") return;

        total += product.price * item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        const name = document.createElement("span");
        name.textContent =
            product.name + " × " + item.quantity;

        const amount = document.createElement("strong");
        amount.textContent =
            "₹" + product.price * item.quantity;

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => removeFromCart(product.id);

        div.append(name, amount, remove);

        cartItems.appendChild(div);

    });

    document.getElementById("cartTotal").textContent =
        "Total: ₹" + total;

}


function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveData();

    updateCartCount();

    displayCart();

}


// CONTACT SELLER

function contactSeller(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const subject = encodeURIComponent(
        "Enquiry about " + product.name
    );

    const body = encodeURIComponent(
        "Hello " + product.seller +
        ", I am interested in your " + product.name +
        ". Please share more details."
    );

    window.location.href =
        "mailto:" + encodeURIComponent(product.email) +
        "?subject=" + subject +
        "&body=" + body;

}


// CHECKOUT

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(
        "This is a demo marketplace. A secure payment gateway " +
        "and order management system must be connected for real purchases."
    );

}


// CLOSE MODAL WHEN CLICKING OUTSIDE

window.onclick = function(event) {

    const sellModal = document.getElementById("sellModal");
    const cartModal = document.getElementById("cartModal");

    if (event.target === sellModal) {
        closeSellForm();
    }

    if (event.target === cartModal) {
        closeCart();
    }

};


// INITIALIZE WEBSITE

displayProducts();
updateCartCount();
