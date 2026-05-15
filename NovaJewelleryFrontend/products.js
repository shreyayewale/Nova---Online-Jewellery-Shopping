const apiUrl = "http://localhost:51321/api/Product/GetAll";

$(document).ready(function () {

    let params = new URLSearchParams(window.location.search);
    let categoryId = params.get("catId");

    loadProducts();
    updateCartCount();

    function loadProducts() {

        $.ajax({
            url: apiUrl,
            type: "GET",

            success: function (data) {

                let productContainer = $("#productContainer");
                productContainer.empty();

                let filteredProducts = data;

                if (categoryId) {
                    filteredProducts = data.filter(p => p.CategoryId == categoryId);
                }

                if (filteredProducts.length === 0) {
                    productContainer.append("<h2>No products found</h2>");
                    return;
                }

                $.each(filteredProducts, function (i, product) {

                    // ✅ FINAL IMAGE FIX
                    let imgPath = `http://localhost:51321/${product.Image}`;

                    let card = `
                        <div class="product-card">
                            <img src="${imgPath}" onerror="this.src='images/default.png'">
                            
                            <h3>${product.ProductName}</h3>

                            <div class="stars">
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star-half-stroke"></i>
                            </div>

                            <p>${product.Description}</p>
                            <h4>₹ ${product.Price}</h4>

                            <button onclick='addToCart(${product.ProductId})'>
                                Add to Cart
                            </button>
                        </div>
                    `;

                    productContainer.append(card);
                });
            },

            error: function () {
                alert("Error loading products");
            }
        });
    }
});