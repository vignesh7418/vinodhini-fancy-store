let cartCount = 0;

let cartItems = [];


function addToCart(productName, price) {

    cartCount++;

    cartItems.push({
        name: productName,
        price: price
    });

    document.getElementById("cartCount").innerText = cartCount;

    alert(productName + " added to cart! 🛒");

    console.log(cartItems);
}


function scrollToProducts() {

    document.getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });

}


function searchProducts() {

    let input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    let products =
        document.querySelectorAll(".product-card");


    products.forEach(function(product) {

        let productName =
            product.querySelector("h3")
            .innerText
            .toLowerCase();

        if (productName.includes(input)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}