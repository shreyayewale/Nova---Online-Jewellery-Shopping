

function placeOrder() {

    let userId = sessionStorage.getItem("userid");

    if (!userId) {
        alert("Please login first!");
        window.location.href = "Login.html";
        return;
    }

    let cardNumber = $("input[placeholder='1234 5678 9012 3456']").val();
    // let name = $("input[placeholder='Enter name']").val();
    let cvv = $("input[placeholder='123']").val();

    if (!cardNumber || !cvv) {
        alert("Please fill all fields");
        return;
    }

    if (cardNumber.replace(/\s/g, "").length != 16) {
        alert("Invalid card number");
        return;
    }

    if (cvv.length != 3) {
        alert("Invalid CVV");
        return;
    }

    $.ajax({
        url: `http://localhost:51321/api/Order/PlaceOrder?userId=${userId}`,
        type: "POST",

        success: function (res) {
            alert(res);
            window.location.href = "Bill.html";
        },

        error: function (err) {
            console.log(err);
            alert("Error placing order");
        }
    });
}