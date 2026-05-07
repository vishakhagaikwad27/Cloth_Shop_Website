const products = [
{name:"Dress",price:1500,img:"assets/dress.png"},
{name:"Kurti",price:1000,img:"assets/kurti.png"},
{name:"Top",price:700,img:"assets/top.png"},
{name:"Gown",price:2000,img:"assets/gown.png"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart(){
localStorage.setItem("cart", JSON.stringify(cart));
}

function loadProducts(){
const list = document.getElementById("productList");
if(!list) return;

list.innerHTML = "";

products.forEach((p, i) => {
const div = document.createElement("div");
div.className = "card";

div.innerHTML = `
<img src="${p.img}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
`;

const btn = document.createElement("button");
btn.textContent = "Add to Cart";
btn.onclick = function(){ addToCart(i); };

div.appendChild(btn);
list.appendChild(div);
});
}

function addToCart(i){
cart.push(products[i]);
saveCart();
renderCart();
}

function renderCart(){
const ul = document.getElementById("cartItems");
const total = document.getElementById("total");

if(!ul || !total) return;

ul.innerHTML = "";
let sum = 0;

cart.forEach((item, index) => {
sum += item.price;

const li = document.createElement("li");
li.textContent = item.name + " ₹" + item.price;

const btn = document.createElement("button");
btn.textContent = "X";
btn.onclick = function(){ removeItem(index); };

li.appendChild(btn);
ul.appendChild(li);
});

total.textContent = "Total: ₹" + sum;
}

function removeItem(i){
cart.splice(i,1);
saveCart();
renderCart();
}

loadProducts();
renderCart();