var heading=document.getElementById("heading");
heading.innerHTML="<h1>PRODUCT LIST</h1>";
async function getAllProducts() {
    const response=await fetch("https://fakestoreapi.com/products")
    console.log("response:",response)
    const products=await response.json();
    console.log("product:",products)
    var productCardList = document.getElementById("productCardContainer");
var productCards = "";

for (var p of products) {
    productCards =
        productCards +
        `
        <div class="product-card">
            <div class="product-image">
                <img src="${p.image}" alt="Product">
            </div>

            <div class="product-info">
                <div class="title">${p.title}</div>
                <div class="product-price">${p.price}</div>
            </div>
        </div>
        `;
}

productCardList.innerHTML = productCards;

}
getAllProducts()