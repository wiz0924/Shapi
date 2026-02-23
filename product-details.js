function getCookie(name) {
    let cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].split("=");
        if (cookie[0] === name) {
            return decodeURIComponent(cookie[1]);
        }
    }
    return "";
}

window.onload = function() {

    const title = getCookie("productTitle");
    const price = getCookie("productPrice");
    const oldPrice = getCookie("productOldPrice");
    const discount = getCookie("productDiscount");
    const rating = getCookie("productRating");
    const sold = getCookie("productSold");
    const wholesale = getCookie("productWholesale");
    const image = getCookie("productImage");

    if (document.getElementById("productTitle"))
        document.getElementById("productTitle").innerText = title;

    if (document.getElementById("productPrice"))
        document.getElementById("productPrice").innerText = price;

    if (document.getElementById("productOldPrice"))
        document.getElementById("productOldPrice").innerText = oldPrice;

    if (document.getElementById("productDiscount"))
        document.getElementById("productDiscount").innerText = discount;

    if (document.getElementById("productRating"))
        document.getElementById("productRating").innerText = rating;

    if (document.getElementById("productSold"))
        document.getElementById("productSold").innerText = sold;

    if (document.getElementById("productWholesale"))
        document.getElementById("productWholesale").innerText = wholesale;

    if (document.getElementById("productImage"))
        document.getElementById("productImage").src = image;


    const optionName = getCookie("productOptionName");
    const optionValues = getCookie("productOptionValues");
    const optionContainer = document.getElementById("dynamicOptionContainer");

    if (optionContainer && optionName && optionValues) {

        const valuesArray = optionValues.split(",");

        let htmlContent = `
            <label>${optionName}:</label>
            <select id="productSelect">
        `;

        for (let i = 0; i < valuesArray.length; i++) {
            let cleanValue = valuesArray[i].trim();
            htmlContent += `<option value="${cleanValue}">${cleanValue}</option>`;
        }

        htmlContent += `</select>`;

        optionContainer.innerHTML = htmlContent;
        optionContainer.style.display = "block";

    } else if (optionContainer) {
        optionContainer.style.display = "none";
    }

};