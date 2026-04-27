const btns = document.querySelectorAll(".add-btn");
const orders = document.getElementById("order-list");
let cart = {};

function updateTotal(){
    let total = 0;
    for(let key in cart){
        total += cart[key].price * cart[key].qty;
    }
    document.getElementById("total").textContent = "Total : ₹" + total;
}

function renderCart(){
    orders.innerHTML = "";
    for(let key in cart){
        let li = document.createElement("li");
        let minus = document.createElement("button");
        minus.textContent = "-";
        minus.className = "cart-minus";
        minus.addEventListener("click",()=>{
            cart[key].qty--;
            if(cart[key].qty <= 0) delete cart[key];
            renderCart();
        })
        let plus = document.createElement("button");
        plus.textContent = "+";
        plus.className = "cart-plus";
        plus.addEventListener("click",()=>{
            cart[key].qty++;
            renderCart();
        })
        li.textContent = key + " x " + cart[key].qty + " = ₹" + (cart[key].price * cart[key].qty) + " ";
        li.appendChild(minus);
        li.appendChild(plus);
        orders.appendChild(li);
    }
    updateTotal();
}

btns.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        let name = btn.dataset.name;
        let price = Number(btn.dataset.price);
        if(cart[name]){
            cart[name].qty++;
        } else {
            cart[name] = {price: price, qty: 1};
        }
        renderCart();
    })
})
