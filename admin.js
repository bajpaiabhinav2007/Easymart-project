
let orders =
JSON.parse(localStorage.getItem("orders"))
|| [];

let totalRevenue = 0;
let customers = [];
let pendingOrders = 0;
let deliveredOrders = 0;

orders.forEach(order => {

totalRevenue += Number(order.finalTotal || 0);

if(
order.mobile &&
!customers.includes(order.mobile)
){
customers.push(order.mobile);
}

let status =
String(order.status || "")
.trim()
.toLowerCase();

if(status === "delivered"){

deliveredOrders++;

}
else{

pendingOrders++;

}

});

document.getElementById("totalOrders")
.innerText = orders.length;

document.getElementById("deliveredOrders")
.innerText = deliveredOrders;

document.getElementById("pendingOrders")
.innerText = pendingOrders;

document.getElementById("totalRevenue")
.innerText = "₹" + totalRevenue;

document.getElementById("totalCustomers")
.innerText = customers.length;



