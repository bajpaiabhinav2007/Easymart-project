function login(){

let mobile =
document.getElementById("mobile").value.trim();

let password =
document.getElementById("password").value.trim();

let deliveryBoys =
JSON.parse(
localStorage.getItem("deliveryBoys")
) || [];

let user =
deliveryBoys.find(boy =>

(boy.mobile === mobile ||
 boy.phone === mobile) &&

boy.password === password

);

if(user){

localStorage.setItem(
"loggedDeliveryBoy",
JSON.stringify(user)
);

alert("✅ Login Successful");

window.location.href =
"deliverydashboard.html";

}

else{

alert(
"❌ Invalid Login Details"
);

}

}