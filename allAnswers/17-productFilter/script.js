const products = [
    {name:"Laptop", category:"Electronics", price:"₹45000"},
    {name:"Phone", category:"Electronics", price:"₹15000"},
    {name:"T-Shirt", category:"Clothing", price:"₹499"},
    {name:"Jeans", category:"Clothing", price:"₹1200"},
    {name:"Sneakers", category:"Footwear", price:"₹2500"},
    {name:"Sandals", category:"Footwear", price:"₹800"},
    {name:"Headphones", category:"Electronics", price:"₹1500"},
    {name:"Jacket", category:"Clothing", price:"₹2000"}
];

const container = document.getElementById("products");

function renderProducts(filter){
    container.innerHTML = "";
    let filtered = filter === "All" ? products : products.filter(p => p.category === filter);
    filtered.forEach((item)=>{
        let card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = "<h3>"+item.name+"</h3><p>"+item.category+"</p><p><b>"+item.price+"</b></p>";
        container.appendChild(card);
    })
}

renderProducts("All");

document.querySelectorAll(".filter-btn").forEach((btn)=>{
    btn.addEventListener("click",()=>{
        renderProducts(btn.dataset.cat);
    })
})
