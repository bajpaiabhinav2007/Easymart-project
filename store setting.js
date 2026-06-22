
loadSettings();

function saveSettings(){

let settings = {

storeName:
document.getElementById("storeName").value,

ownerName:
document.getElementById("ownerName").value,

contactNumber:
document.getElementById("contactNumber").value,

storeEmail:
document.getElementById("storeEmail").value,

storeAddress:
document.getElementById("storeAddress").value,

deliveryCharge:
document.getElementById("deliveryCharge").value,

freeDeliveryLimit:
document.getElementById("freeDeliveryLimit").value

};

localStorage.setItem(
"storeSettings",
JSON.stringify(settings)
);

alert(
"✅ Settings Saved Successfully"
);

}

function loadSettings(){

let settings =
JSON.parse(
localStorage.getItem("storeSettings")
);

if(!settings) return;

document.getElementById("storeName").value =
settings.storeName || "";

document.getElementById("ownerName").value =
settings.ownerName || "";

document.getElementById("contactNumber").value =
settings.contactNumber || "";

document.getElementById("storeEmail").value =
settings.storeEmail || "";

document.getElementById("storeAddress").value =
settings.storeAddress || "";

document.getElementById("deliveryCharge").value =
settings.deliveryCharge || "";

document.getElementById("freeDeliveryLimit").value =
settings.freeDeliveryLimit || "";

}

