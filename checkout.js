
// =====================
// CART DATA
// =====================

let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];

let totalItems = cart.length;

let itemsTotal = 0;


// =====================
// CALCULATE PRICE
// =====================

cart.forEach(item => {

let price = 0;

let match =
item.variant.match(/₹(\d+)/);

if(match){

price = parseInt(match[1]);

}

itemsTotal += price;

});


// =====================
// DELIVERY CHARGE
// =====================

let deliveryCharge = 0;

if(itemsTotal > 0 && itemsTotal < 299){

deliveryCharge = 20;

}


// =====================
// FINAL TOTAL
// =====================

let finalTotal =
itemsTotal + deliveryCharge;


// =====================
// SHOW SUMMARY
// =====================

document.getElementById("totalItems")
.innerText = totalItems;

document.getElementById("itemsTotal")
.innerText = "₹" + itemsTotal;

document.getElementById("deliveryCharge")
.innerText =
deliveryCharge === 0
? "FREE"
: "₹20";

document.getElementById("finalTotal")
.innerText =
"₹" + finalTotal;


// =====================
// PROFILE AUTO FILL
// =====================

let profile =
JSON.parse(
localStorage.getItem("customerProfile")
)
|| {};

if(document.getElementById("name")){

document.getElementById("name").value =
profile.name || "";

}

if(document.getElementById("mobile")){

document.getElementById("mobile").value =
profile.mobile || "";

}


// =====================
// PLACE ORDER
// =====================

document.getElementById("checkoutForm")
.addEventListener("submit", function(e){

e.preventDefault();

let paymentOption =
document.querySelector(
'input[name="payment"]:checked'
);

if(!paymentOption){

alert(
"⚠ Please Select Payment Method"
);

return;

}

let payment =
paymentOption.value;


// =====================
// COMING SOON PAYMENTS
// =====================

if(payment === "UPI"){

alert(
"🚧 UPI Payments Coming Soon"
);

return;

}

if(payment === "Card"){

alert(
"💳 Card Payments Coming Soon"
);

return;

}


// =====================
// CUSTOMER DETAILS
// =====================

let name =
document.getElementById("name").value;

let mobile =
document.getElementById("mobile").value;

let house =
document.getElementById("house").value;

let street =
document.getElementById("street").value;

let city =
document.getElementById("city").value;

let state =
document.getElementById("state").value;

let pincode =
document.getElementById("pincode").value;


// =====================
// VALIDATION
// =====================

if(
name === "" ||
mobile === "" ||
house === "" ||
street === "" ||
city === "" ||
state === "" ||
pincode === ""
){

alert(
"⚠ Please Fill All Details"
);

return;

}


// =====================
// GET ORDERS
// =====================

let orders =
JSON.parse(
localStorage.getItem("orders")
)
|| [];


// =====================
// SAVE ORDER
// =====================

orders.push({

customerName: name,

mobile: mobile,

address:
house + ", " +
street + ", " +
city + ", " +
state + " - " +
pincode,

paymentMethod: payment,

totalItems: totalItems,

itemsTotal: itemsTotal,

deliveryCharge: deliveryCharge,

finalTotal: finalTotal,

status: "Order Placed",

date:
new Date().toLocaleString(),

items: cart

});


// =====================
// SAVE ORDERS
// =====================

localStorage.setItem(
"orders",
JSON.stringify(orders)
);


// =====================
// ADD NOTIFICATION
// =====================

let notifications =
JSON.parse(
localStorage.getItem("notifications")
)
|| [];

notifications.push({

title:"📦 Order Placed",

message:
"Your order of ₹" +
finalTotal +
" has been placed successfully.",

date:
new Date().toLocaleString()

});

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);


// =====================
// CLEAR CART
// =====================

localStorage.removeItem("cart");


// =====================
// SUCCESS
// =====================

alert(
"🎉 Order Placed Successfully!"
);

window.location.href =
"my orders.html";

});
