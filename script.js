let products = [
{
id:1,
name:"Shoes",
price:999,
image:"https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg"
},
{
id:2,
name:"Headphones",
price:1499,
image:"https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg"
},
{
id:3,
name:"Camera",
price:25000,
image:"https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg"
},
{
id:4,
name:"Watch",
price:1999,
image:"https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg"
},
{
id:5,
name:"Bag",
price:799,
image:"https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg"
},
{
id:6,
name:"Laptop",
price:55000,
image:"https://images.pexels.com/photos/18105/pexels-photo.jpg"
},
{
id:7,
name:"Mobile",
price:12000,
image:"https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg"
},
{
id:8,
name:"Sunglasses",
price:599,
image:"https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg"
},
{
id:9,
name:"Perfume",
price:899,
image:"https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg"
},
{
id:10,
name:"T-Shirt",
price:499,
image:"https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg"
}
];

function showProducts(){
let html="";

products.forEach(p=>{
html+=`
<div class="card">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="addToCart(${p.id})">
Add To Cart
</button>
</div>
`;
});

document.getElementById("productList").innerHTML=html;
}

function placeOrder() {
alert("Button Working");
  let cart =
  JSON.parse(localStorage.getItem("cart")) || [];

  if(cart.length === 0){
    alert("Cart is Empty");
    return;
  }

  localStorage.setItem("orders", JSON.stringify(cart));

  localStorage.removeItem("cart");

  alert("Order Placed Successfully");

  location.reload();
}

function addToCart(id){
let cart=JSON.parse(localStorage.getItem("cart")) || [];

let product=products.find(p=>p.id===id);

cart.push(product);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Added To Cart");
}

if(document.getElementById("productList")){
showProducts();
}