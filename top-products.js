const products = [
    {
        title: "Waterproof Laptop Bag",
        price: "₱1,499",
        oldPrice: "₱2,199",
        discount: "32% OFF",
        rating: "4.8 ⭐",
        sold: "1,200 sold",
        wholesale: "₱1,300 (Wholesale)",
        image: "https://krewkart.com/cdn/shop/files/1_7f56d0d7-cb94-4058-981e-10df223f49bc_1080x.jpg?v=1726136350",
        type: ["White", "Black"]
    },
    {
        title: "Gaming Mouse",
        price: "₱799",
        oldPrice: "₱1,099",
        discount: "27% OFF",
        rating: "4.6 ⭐",
        sold: "900 sold",
        wholesale: "₱700 (Wholesale)",
        image: "https://rukminim2.flixcart.com/image/480/640/ky1vl3k0/mouse/m/q/m/2-4ghz-rechargeable-wireless-gaming-mouse-x8-professional-gaming-original-imagad723mv9vxyz.jpeg?q=90",
        type: ["Wired", "Wireless"]
    },
    {
        title: "Mechanical Keyboard",
        price: "₱2,499",
        oldPrice: "₱3,000",
        discount: "17% OFF",
        rating: "4.9 ⭐",
        sold: "2,300 sold",
        wholesale: "₱2,200 (Wholesale)",
        image: "https://m.media-amazon.com/images/I/71fRP7KY9hL._AC_SL1000__.jpg",
        type: ["Blue Switch", "Red Switch", "Brown Switch"]
    },
    {
        title: "Smart Watch",
        price: "₱1,999",
        oldPrice: "₱2,599",
        discount: "23% OFF",
        rating: "4.5 ⭐",
        sold: "1,100 sold",
        wholesale: "₱1,800 (Wholesale)",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIEZU1F-2LP3EnI_j_6ZOFrV-ZcqCdlXBXnA&s",
        type: ["Silicone Strap", "Metal Strap"]
    },
    {
        title: "Bluetooth Speaker",
        price: "₱1,299",
        oldPrice: "₱1,799",
        discount: "28% OFF",
        rating: "4.7 ⭐",
        sold: "1,600 sold",
        wholesale: "₱1,100 (Wholesale)",
        image: "https://cdn.thewirecutter.com/wp-content/media/2024/11/portablebluetoothspeakers-2048px-9130.jpg?auto=webp&quality=75&width=1024",
        type: ["Black", "Midnight Blue", "Crimson Red"]
    },
    {
        title: "16GB DDR4 RAM Kit (2x8GB) 3200MHz",
        price: "₱3,999",
        oldPrice: "₱4,599",
        discount: "13% OFF",
        rating: "4.9 ⭐",
        sold: "750 sold",
        wholesale: "₱3,700 (Wholesale)",
        image: "https://easypc.com.ph/cdn/shop/files/Kingston_Fury_Beast_KF432C16BB2AK2_16_Black-b_2048x.jpg?v=1697441812",
        type: ["RGB", "Non-RGB"]
    }
];

const grid = document.getElementById("productGrid");

products.forEach(product => {

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}" alt="Product">
        <h3>${product.title}</h3>
        <p class="price">${product.price}</p>
    `;

    card.onclick = function () {
        setProductCookie(product);
        window.location.href = "product-details.html";
    };

    grid.appendChild(card);
});

function setProductCookie(product) {

    document.cookie = "productTitle=" + encodeURIComponent(product.title);
    document.cookie = "productPrice=" + encodeURIComponent(product.price);
    document.cookie = "productOldPrice=" + encodeURIComponent(product.oldPrice);
    document.cookie = "productDiscount=" + encodeURIComponent(product.discount);
    document.cookie = "productRating=" + encodeURIComponent(product.rating);
    document.cookie = "productSold=" + encodeURIComponent(product.sold);
    document.cookie = "productWholesale=" + encodeURIComponent(product.wholesale);
    document.cookie = "productImage=" + encodeURIComponent(product.image);

    document.cookie = "productOptionName=; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    document.cookie = "productOptionValues=; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

    if (product.type) {
        document.cookie = "productOptionName=Type";
        document.cookie = "productOptionValues=" + product.type.join(",");
    }
}