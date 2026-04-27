const products = [
    {name:"Laptop", category:"Electronics", price:45000},
    {name:"Headphones", category:"Electronics", price:1500},
    {name:"T-Shirt", category:"Clothing", price:499},
    {name:"Sneakers", category:"Footwear", price:2500},
    {name:"Watch", category:"Accessories", price:3000},
    {name:"Backpack", category:"Accessories", price:1200}
];

const gallery = document.getElementById("gallery");

products.forEach((item)=>{
    let card = document.createElement("div");
    card.className = "product-card";

    let name = document.createElement("h3");
    name.textContent = item.name;

    let cat = document.createElement("p");
    cat.textContent = item.category;

    let price = document.createElement("p");
    price.className = "product-price";
    price.textContent = "₹" + item.price;

    let btn = document.createElement("button");
    btn.className = "buy-btn";
    btn.textContent = "Buy Now";
    btn.addEventListener("click",()=>{
        alert("You bought " + item.name + " for ₹" + item.price);
    })

    card.appendChild(name);
    card.appendChild(cat);
    card.appendChild(price);
    card.appendChild(btn);
    gallery.appendChild(card);
})
