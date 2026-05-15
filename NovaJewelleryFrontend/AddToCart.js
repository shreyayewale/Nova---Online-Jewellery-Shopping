$(document).ready(function () {

    const userId = sessionStorage.getItem("userid");

    if (!userId) {
        alert("Please login first!");
        window.location.href = "Login.html";
        return;
    }

    loadCart();

    function loadCart() {

        $.ajax({
            type: "GET",
            url: `http://localhost:51321/api/Cart/GetCart?UserId=${userId}`,

            success: function (data) {

                let html = "";
                let total = 0;

                if (data.length === 0) {
                    $("#cart-container").html("<h2>Your cart is empty</h2>");
                    $("#total-bill").text("₹0");
                    return;
                }

                data.forEach(item => {

                    let itemTotal = item.Price * item.Quantity;
                    total += itemTotal;

                    html += `
                        <div class="product-card" data-stock="${item.Stock}">
                            <img src="${item.Image}">

                            <h3>${item.ProductName}</h3>
                            <p>₹${item.Price}</p>

                        
                            

                            <div class="cart-controls">
    <button class="btn-minus" data-id="${item.ProductId}">-</button>
    <span class="qty">${item.Quantity}</span>
    <button class="btn-plus" data-id="${item.ProductId}">+</button>
    <button class="btn-remove" data-id="${item.ProductId}">Remove</button>
</div>
                            

                            <p>Total: ₹${itemTotal}</p>

                            
                        </div>
                    `;
                });

                $("#cart-container").html(html);
                $("#total-bill").text("₹ " + total);
            }
        });
    }

    // REMOVE
    $("#cart-container").on("click", ".btn-remove", function () {

        let productId = $(this).data("id");

        $.ajax({
            type: "DELETE",
            url: `http://localhost:51321/api/Cart/Remove?productId=${productId}&userId=${userId}`,

            success: function () {
                loadCart();
            }
        });
    });

    // PLUS / MINUS FIXED
    $("#cart-container").on("click", ".btn-plus, .btn-minus", function () {

        let productId = $(this).data("id");
        let qtySpan = $(this).siblings("span");
        let qty = parseInt(qtySpan.text());

        let maxStock = parseInt($(this).closest(".product-card").data("stock"));

        if ($(this).hasClass("btn-plus")) {

            if (qty >= maxStock) {
                alert("Stock limit reached!");
                return;
            }
            qty++;

        } else {

            if (qty <= 1) {
                alert("Minimum quantity is 1");
                return;
            }
            qty--;
        }

        let data = {
            UserId: userId,
            ProductId: productId,
            Quantity: qty
        };

        $.ajax({
            type: "PUT",
            url: "http://localhost:51321/api/Cart/UpdateCart",
            data: JSON.stringify(data),
            contentType: "application/json",

            success: function () {
                loadCart();
            }
        });
    });

});

function buyNow() {
    window.location.href = "Payment.html";
}