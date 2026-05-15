$(document).ready(function () {

    let userId = sessionStorage.getItem("userid");

    if (!userId) {
        alert("Please login first");
        window.location.href = "Login.html";
        return;
    }

    loadOrders();

    function loadOrders() {

        $.ajax({
            url: "http://localhost:51321/api/Order/GetBillsByUser?userId=" + userId,
            type: "GET",

            success: function (data) {

                if (!data || data.length === 0) {
                    $("#orderContainer").html("<h3 style='text-align:center;'>No orders found</h3>");
                    return;
                }

                let html = "";

                data.forEach(order => {

                    html += `
                        <div class="order-card">

                            <div class="order-left">
                                <p><b>Order ID:</b> ${order.OrderId}</p>
                                <p><b>Date:</b> ${new Date(order.OrderDate).toLocaleString()}</p>
                            </div>

                            <div class="order-center">
                                <p><b>Total:</b></p>
                                <h3>₹${order.TotalAmount}</h3>
                            </div>

                            <div class="order-right">
                                <button onclick="viewBill(${order.OrderId})">
                                    View
                                </button>
                            </div>

                        </div>
                    `;
                });

                $("#orderContainer").html(html);
            },

            error: function () {
                alert("Error loading order history");
            }
        });
    }

});

// VIEW BILL
function viewBill(orderId) {
    window.location.href = "Bill.html?orderId=" + orderId;
}