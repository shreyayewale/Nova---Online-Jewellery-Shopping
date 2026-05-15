
$(document).ready(function () {

    let userId = sessionStorage.getItem("userid");

    if (!userId) {
        alert("Login first");
        window.location.href = "Login.html";
        return;
    }

    loadBill();

    function loadBill() {

        $.ajax({
            
            url: `http://localhost:51321/api/OrderDetails/GetBill?userId=${userId}`,
            type: "GET",

            success: function (data) {

                console.log("BILL DATA:", data); 

                let html = "";
                let total = 0;

                if (!data || data.length === 0) {
                    $("#bill-box").html("<h3>No Orders Found</h3>");
                    return;
                }

                
                $("#userName").text(data[0].Name);
                $("#orderId").text(data[0].OrderId);
                $("#date").text(new Date(data[0].OrderDate).toLocaleString());

                data.forEach(item => {

                    let itemTotal = item.Price * item.Quantity;
                    total += itemTotal;

                    html += `
                        <p>
                            ${item.ProductName} |
                            Price: ₹${item.Price} |
                            Qty: ${item.Quantity} |
                            Total: ₹${itemTotal}
                        </p>
                    `;
                });

                $("#items").html(html);
                $("#total").text(total);
            },

            error: function (err) {
                console.log(err);
                alert("Error loading bill");
            }
        });
    }

});