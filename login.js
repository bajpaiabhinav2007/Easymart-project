const loginTab =
document.getElementById("loginTab");

const signupTab =
document.getElementById("signupTab");

const loginForm =
document.getElementById("loginForm");

const signupForm =
document.getElementById("signupForm");

loginTab.addEventListener("click", () => {

    loginForm.style.display = "flex";

    signupForm.style.display = "none";

    loginTab.classList.add("active");

    signupTab.classList.remove("active");
});

signupTab.addEventListener("click", () => {

    signupForm.style.display = "flex";

    loginForm.style.display = "none";

    signupTab.classList.add("active");

    loginTab.classList.remove("active");
});

// yha par login button tap ke liye code hai.

document.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Login Successful!");

    window.location.href = "product.html";

});