let editId = null;

// Load Products

async function loadProducts() {

    const container =
    document.getElementById("productsContainer");

    container.innerHTML = "";

    try {

        const response =
        await fetch(
            "http://localhost:5000/api/products"
        );

        const products =
        await response.json();

        console.log("SERVER RESPONSE:", products);
        console.log("STATUS:", response.status);

        if(products.length === 0){

            container.innerHTML = `
            <h3 style="text-align:center;color:gray;">
            No Products Added Yet
            </h3>
            `;

            return;
        }

        products.forEach((product)=>{

            container.innerHTML += `

            <div class="product-card">

                <h3>${product.name}</h3>

                <p>
                <b>Category:</b>
                ${product.category}
                </p>

                <p>
                <b>Price:</b>
                ₹${product.price}
                </p>

                <p>
                <b>Stock:</b>
                ${product.stock}
                </p>

                <p>
                <b>Variant:</b>
                ${product.variant || "-"}
                </p>

                <div class="card-buttons">

                    <button
                    class="edit-btn"
                    onclick="editProduct('${product._id}')">
                    ✏ Edit
                    </button>

                    <button
                    class="delete-btn"
                    onclick="deleteProduct('${product._id}')">
                    🗑 Delete
                    </button>

                </div>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);

        alert("Server Error");

    }

}

// Add Product OR Update Product

async function addProduct(){

    const name =
    document.getElementById("productName").value.trim();

    const category =
    document.getElementById("category").value.trim();

    const price =
    document.getElementById("price").value.trim();

    const stock =
    document.getElementById("stock").value.trim();

    const variant =
    document.getElementById("variant").value.trim();

    const image =
    document.getElementById("image").value.trim();

    const rating =
    document.getElementById("rating").value.trim();

    if(
        !name ||
        !category ||
        !price ||
        !stock
    ){

        alert("Please fill all required fields");
        return;
    }

    try{

        let url =
        "http://localhost:5000/api/products";

        let method = "POST";

        if(editId){

            url =
            `http://localhost:5000/api/products/${editId}`;

            method = "PUT";
        }

        const response =
        await fetch(url,{

            method,

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                name,
                category,
                price:Number(price),
                stock:Number(stock),
                variant,
                image,
                rating:Number(rating)

            })

        });

        const data =
        await response.json();

        console.log(data);

        if(!response.ok){

            alert(data.message || "Error");
            return;

        }

        alert(
            editId
            ?
            "✏ Product Updated"
            :
            "✅ Product Added"
        );

        editId = null;

        clearForm();

        loadProducts();

    }

    catch(error){

        console.log(error);

        alert("Server Error");

    }

}

// Edit Product

async function editProduct(id){

    try{

        const response =
        await fetch(
            "http://localhost:5000/api/products"
        );

        const products =
        await response.json();

        const product =
        products.find(
            p => p._id === id
        );

        if(!product){

            alert("Product Not Found");
            return;

        }

        editId = id;

        document.getElementById("productName").value =
        product.name || "";

        document.getElementById("category").value =
        product.category || "";

        document.getElementById("price").value =
        product.price || "";

        document.getElementById("stock").value =
        product.stock || "";

        document.getElementById("variant").value =
        product.variant || "";

        document.getElementById("image").value =
        product.image || "";

        document.getElementById("rating").value =
        product.rating || "";

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    }

    catch(error){

        console.log(error);

        alert("Edit Error");

    }

}

// Delete Product

async function deleteProduct(id){

    if(
        !confirm("Delete this product?")
    ){
        return;
    }

    try{

        const response =
        await fetch(
            `http://localhost:5000/api/products/${id}`,
            {
                method:"DELETE"
            }
        );

        const data =
        await response.json();

        console.log(data);

        alert("🗑 Product Deleted");

        loadProducts();

    }

    catch(error){

        console.log(error);

        alert("Server Error");

    }

}

// Clear Form

function clearForm(){

    document.getElementById("productName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("price").value = "";
    document.getElementById("stock").value = "";
    document.getElementById("variant").value = "";

    if(document.getElementById("image")){
        document.getElementById("image").value = "";
    }

    if(document.getElementById("rating")){
        document.getElementById("rating").value = "";
    }

}

// Initial Load

loadProducts();