const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", function() {
        const product = {
            title: card.dataset.title,
            price: card.dataset.price,
            oldPrice: card.dataset.oldprice,
            discount: card.dataset.discount,
            rating: card.dataset.rating,
            sold: card.dataset.sold,
            wholesale: card.dataset.wholesale,
            image: card.dataset.image,
            // Changed these two lines to be 100% fail-proof:
            optionName: card.getAttribute("data-option-name") || "", 
            optionValues: card.getAttribute("data-option-values") || "" 
        };

        setProductCookie(product);
        window.location.href = "product-details.html";
    });
});

function setProductCookie(product) {
    document.cookie = "productTitle=" + encodeURIComponent(product.title) + "; path=/";
    document.cookie = "productPrice=" + encodeURIComponent(product.price) + "; path=/";
    document.cookie = "productOldPrice=" + encodeURIComponent(product.oldPrice) + "; path=/";
    document.cookie = "productDiscount=" + encodeURIComponent(product.discount) + "; path=/";
    document.cookie = "productRating=" + encodeURIComponent(product.rating) + "; path=/";
    document.cookie = "productSold=" + encodeURIComponent(product.sold) + "; path=/";
    document.cookie = "productWholesale=" + encodeURIComponent(product.wholesale) + "; path=/";
    document.cookie = "productImage=" + encodeURIComponent(product.image) + "; path=/";
    
    document.cookie = "productOptionName=" + encodeURIComponent(product.optionName) + "; path=/";
    document.cookie = "productOptionValues=" + encodeURIComponent(product.optionValues) + "; path=/";
}