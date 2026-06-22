let orders = JSON.parse(localStorage.getItem("orders")) || [];

let container = document.getElementById("ordersContainer");

displayOrders();

function addNotification(title,message){

let notifications =
JSON.parse(localStorage.getItem("notifications"))
|| [];

notifications.push({

title:title,
message:message,
date:new Date().toLocaleString()

});

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

}

function displayOrders(){

container.innerHTML = "";

if(orders.length === 0){

container.innerHTML = `

<div class="empty">
📭 No Orders Found
</div>
`;

return;

}

let deliveryBoys =
JSON.parse(localStorage.getItem("deliveryBoys"))
|| [];

let reversedOrders = [...orders].reverse();

reversedOrders.forEach((order,reverseIndex)=>{

let index =
orders.length - 1 - reverseIndex;

let itemsHTML = "";

if(order.items){

order.items.forEach(item=>{

itemsHTML += `

<li>
${item.name} - ${item.variant}
</li>
`;

});

}

let deliveryOptions = "";

deliveryBoys.forEach(boy=>{

deliveryOptions += `

<option value="${boy.mobile}"
${order.deliveryBoyMobile===boy.mobile?"selected":""}>
${boy.name}
</option>
`;

});

container.innerHTML += `

<div class="order-card">

<h3>
📦 Order #${index+1}
</h3>

<p>👤 Customer: ${order.customerName}</p>

<p>📞 Mobile: ${order.mobile}</p>

<p>📍 Address: ${order.address}</p>

<p>🛒 Ordered Items:</p>

<ul class="items">
${itemsHTML}
</ul>

<p>💰 Amount: ₹${order.finalTotal}</p>

<p>💳 Payment: ${order.paymentMethod}</p>

<p>📅 Date: ${order.date}</p>

<p>
🚚 Assigned To:
<b>${order.deliveryBoyName || "Not Assigned"}</b>
</p>

<label>
Assign Delivery Boy:
</label>

<br><br>

<select onchange="assignDeliveryBoy(${index},this.value)">

<option value="">
Select Delivery Boy
</option>

${deliveryOptions}

</select>

<br><br>

<label>
Order Status:
</label>

<br><br>

<select onchange="updateStatus(${index},this.value)">

<option value="Order Placed"
${order.status==="Order Placed"?"selected":""}>
Order Placed
</option>

<option value="Packed"
${order.status==="Packed"?"selected":""}>
Packed
</option>

<option value="Assigned"
${order.status==="Assigned"?"selected":""}>
Assigned
</option>

<option value="Picked Up"
${order.status==="Picked Up"?"selected":""}>
Picked Up
</option>

<option value="Out For Delivery"
${order.status==="Out For Delivery"?"selected":""}>
Out For Delivery
</option>

<option value="Delivered"
${order.status==="Delivered"?"selected":""}>
Delivered
</option>

</select>

<br><br>

<button
class="delete-btn"
onclick="deleteOrder(${index})">

🗑 Delete Order

</button>

</div>

`;

});

}

function assignDeliveryBoy(index,mobile){

let deliveryBoys =
JSON.parse(localStorage.getItem("deliveryBoys"))
|| [];

let boy =
deliveryBoys.find(
b => b.mobile === mobile
);

if(!boy) return;

orders[index].deliveryBoyName =
boy.name;

orders[index].deliveryBoyMobile =
boy.mobile;

if(
orders[index].status ===
"Order Placed"
){
orders[index].status =
"Assigned";
}

localStorage.setItem(
"orders",
JSON.stringify(orders)
);

addNotification(
"🚚 Delivery Assigned",
`Order assigned to ${boy.name}`
);

alert(
"🚚 Delivery Boy Assigned Successfully"
);

displayOrders();

}

function updateStatus(index,status){

orders[index].status = status;

localStorage.setItem(
"orders",
JSON.stringify(orders)
);

addNotification(
"📦 Order Update",
`Order #${index+1} status changed to ${status}`
);

alert(
"✅ Order Status Updated"
);

displayOrders();

}

function deleteOrder(index){

if(confirm(
"Delete this order?"
)){

addNotification(
"🗑 Order Deleted",
`Order #${index+1} deleted by admin`
);

orders.splice(index,1);

localStorage.setItem(
"orders",
JSON.stringify(orders)
);

displayOrders();

alert(
"🗑 Order Deleted"
);

}

}
