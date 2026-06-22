
function signup(){

let name =
document.getElementById("name").value.trim();

let mobile =
document.getElementById("mobile").value.trim();

let password =
document.getElementById("password").value.trim();

if(
name === "" ||
mobile === "" ||
password === ""
){
alert("⚠ Fill All Fields");
return;
}

let deliveryBoys =
JSON.parse(
localStorage.getItem("deliveryBoys")
)
|| [];

let alreadyExists =
deliveryBoys.find(
boy => boy.mobile === mobile
);

if(alreadyExists){

alert(
"ℹ Account Already Registered.\nPlease Login."
);

window.location.href =
"Delivery boy login.html";

return;

}

deliveryBoys.push({

name:name,
mobile:mobile,
password:password,
status:"Active"

});

localStorage.setItem(
"deliveryBoys",
JSON.stringify(deliveryBoys)
);

alert(
"✅ Account Created Successfully"
);

window.location.href =
"Delivery boy login.html";

}

