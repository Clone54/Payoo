document.getElementById("login-btn").addEventListener("click", function() {
    const numberInput = document.getElementById("input-number");
    const contactNumber = numberInput.value;

    const inputPin = document.getElementById("input-pin");
    const pin = inputPin.value;

    if(contactNumber === "01871528249" && pin === "528249") {
        alert("Login successful!");
        window.location.href = "./home.html";
    }
    else{
        alert("Login failed!");
        return;
    }
})
