async function loadProducts() {

    try {

        const response =
        await fetch("http://localhost:5000/api/products");

        const products =
        await response.json();

        const container =
        document.getElementById("productsContainer");

        container.innerHTML = "";

        products.forEach(product => {

            container.innerHTML += `

            <div class="product-card"
            data-category="${product.category.toLowerCase()}">

                <img
                src="${product.image}"
                alt="${product.name}">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <p>Stock: ${product.stock}</p>

                <p>${product.variant}</p>

                <div class="rating">
                    ⭐ ${product.rating}
                </div>

                <div class="bottom">

                    <button
class="add-cart"
onclick="addToCart(
'${product.name}',
'${product.variant}',
${product.price}
)">
Add To Cart
</button>

                </div>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);

    }

}


function addToCart(name, variant, price){

    let cart =
    JSON.parse(
    localStorage.getItem("cart")
    ) || [];

    cart.push({
        name,
        variant,
        price,
        quantity: 1
    });

    localStorage.setItem(
    "cart",
    JSON.stringify(cart)
    );

    updateCartCount();

    alert("Added To Cart");
}



function updateCartCount() {

    let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

    let count = 0;

    cart.forEach(item => {
        count += item.quantity || 1;
    });

    document.getElementById("cartCount").innerText =
    count;
}


// orderonwhatsapp code::

function orderOnWhatsApp(){

    let cart =
    JSON.parse(localStorage.getItem("cart"))
    || [];

    if(cart.length === 0){

        alert("Cart is empty");

        return;
    }

    let message =
    "Hello EasyMart,%0A%0AMy Order:%0A";

    cart.forEach((item,index)=>{

        message +=
        `${index+1}. ${item.name}%0A`;

    });

    window.open(
    `https://wa.me/8948558170?text=${message}`,
    "_blank"
    );

}


document.getElementById("locationBtn")
.addEventListener("click", async () => {

    if (!navigator.geolocation) {

        alert("Geolocation is not supported");

        return;
    }

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            console.log("Latitude:", lat);
            console.log("Longitude:", lon);

            try {

                const response = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
                );

                const data = await response.json();

                console.log(data);

                const city =
                    data.address.city ||
                    data.address.town ||
                    data.address.village ||
                    "Unknown City";

                const state =
                    data.address.state ||
                    "Unknown State";

                const pincode =
                    data.address.postcode ||
                    "No Pincode";

                document.getElementById("locationName")
                .innerText =
                `${city} - ${pincode}`;

                // Save for future use
                localStorage.setItem(
                    "customerLocation",
                    JSON.stringify({
                        latitude: lat,
                        longitude: lon,
                        city: city,
                        state: state,
                        pincode: pincode
                    })
                );

            }

            catch (error) {

                console.log(error);

                alert("Location fetch failed");

            }

        },

        (error) => {

            alert("Please allow location access");

            console.log(error);

        }

    );

});


updateCartCount();
loadProducts();

// Category Filter

const categoryButtons =
document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        let category =
        button.dataset.category;

        let cards =
        document.querySelectorAll(".product-card");

        cards.forEach(card => {

            if(
                category === "all" ||
                card.dataset.category === category
            ){

                card.style.display = "block";

            }

            else{

                card.style.display = "none";

            }

        });

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

    });

});


// Search Products

document
.getElementById("searchInput")
.addEventListener("keyup", () => {

    let searchText =
    document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".product-card");

    cards.forEach(card => {

        let productName =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        if(
            productName.includes(searchText)
        ){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

});

