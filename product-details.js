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
    document.getElementById("productTitle").innerText = getCookie("productTitle");
    document.getElementById("productPrice").innerText = getCookie("productPrice");
    document.getElementById("productOldPrice").innerText = getCookie("productOldPrice");
    document.getElementById("productDiscount").innerText = getCookie("productDiscount");
    document.getElementById("productRating").innerText = getCookie("productRating");
    document.getElementById("productSold").innerText = getCookie("productSold");
    document.getElementById("productWholesale").innerText = getCookie("productWholesale");
    document.getElementById("productImage").src = getCookie("productImage");

    const optionName = getCookie("productOptionName");
    const optionValues = getCookie("productOptionValues");
    const optionContainer = document.getElementById("dynamicOptionContainer");

    if (optionName && optionValues) {
        const valuesArray = optionValues.split(',');
        let htmlContent = `<label>${optionName}:</label> <select id="productSelect">`;
        
        for (let i = 0; i < valuesArray.length; i++) {
            let cleanValue = valuesArray[i].trim();
            htmlContent += `<option value="${cleanValue}">${cleanValue}</option>`;
        }
        
        htmlContent += `</select>`;
        optionContainer.innerHTML = htmlContent;
        optionContainer.style.display = "block"; 
    } else {
        optionContainer.style.display = "none";
    }
};