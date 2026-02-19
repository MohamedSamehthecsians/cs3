const products = [
  {
    id: 1,
    slug: "galaxy-s24-ultra",
    title: "Samsung Galaxy S24 Ultra",
    description: "6.8-inch AMOLED display, Snapdragon 8 Gen 3, 200MP camera.",
    image: "pics/samsung.jpeg",
    old_price: 1499,
    price_after_sale: 1299,
    currency: "USD"
  },
  {
    id: 2,
    slug: "iphone-15-pro-max",
    title: "Apple iPhone 15 Pro Max",
    description: "A17 Pro chip, titanium design, 48MP camera, long battery life.",
    image: "pics/iphone15.jpg",
    old_price: 1599,
    price_after_sale: 1499,
    currency: "USD"
  },
  {
    id: 3,
    slug: "macbook-air-m3",
    title: "MacBook Air M3",
    description: "13-inch Retina display, M3 chip, 8GB RAM, 256GB SSD.",
    image: "pics/mac.jpg",
    old_price: 1399,
    price_after_sale: 1249,
    currency: "USD"
  },
  {
    id: 4,
    slug: "lenovo-legion-7",
    title: "Lenovo Legion 7",
    description: "AMD Ryzen 9, RTX 4070, 16GB RAM, 1TB SSD, 16-inch QHD display.",
    image: "pics/lenovo.jpg",
    old_price: 2199,
    price_after_sale: 1999,
    currency: "USD"
  },
  {
    id: 5,
    slug: "anker-powercore-20000",
    title: "Anker PowerCore 20000mAh Power Bank",
    description: "High-capacity portable charger with fast charging.",
    image: "pics/power.jpg",
    old_price: 69,
    price_after_sale: 49,
    currency: "USD"
  },
  {
    id: 6,
    slug: "sony-wh-1000xm5",
    title: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise-canceling wireless headphones.",
    image: "pics/head.webp",
    old_price: 399,
    price_after_sale: 349,
    currency: "USD"
  },
  {
    id: 7,
    slug: "logitech-mx-master-3s",
    title: "Logitech MX Master 3S Mouse",
    description: "Ergonomic wireless mouse with precision tracking and fast scrolling.",
    image: "pics/mouse.jpg",
    old_price: 119,
    price_after_sale: 99,
    currency: "USD"
  },
  {
    id: 8,
    slug: "apple-airpods-pro-2",
    title: "Apple AirPods Pro (2nd Gen)",
    description: "Active noise cancellation, personalized spatial audio, USB-C case.",
    image: "pics/airpods.jpg",
    old_price: 299,
    price_after_sale: 269,
    currency: "USD"
  }
];
let c1 = document.querySelector(".cards");
let indecator = document.querySelector(".cart-indecator")
const cartProducts = []
const removefromcart = (id) => {
  let indexremove = -1
  for(let i = 0; i < cartProducts.length; i++){
    if (cartProducts[i] === id){
      indexremove = i
      break
    }
  }
  cartProducts.splice(indexremove , 1)
  console.log(cartProducts)
  show(products)
  indecator.innerHTML = cartProducts.length
}
const addtocart = (id) =>{
  console.log("hi" ,id)
  cartProducts.push(id)
  console.log(cartProducts.sort())
  show(products)
  indecator.innerHTML = cartProducts.length
}
function show(product){
  c1.innerHTML = ""
  for(let i = 0; i < products.length; i+=1){
  c1.innerHTML += `
    <div class="card">
                <div class="cont2 c1">
                    <img class="phone" src="${product[i].image}">
                      <p class="iphone">${product[i].title}</p>
                      <p class="apple">${product[i].description}</p>
                      <p class="new">${product[i].price_after_sale}${product[i].currency}<span class="old">${product[i].old_price}${product[i].currency}</span></p>
                      <div style="display: flex;">
                      ${cartProducts.includes(product[i].id) ? `<button onclick="removefromcart(${product[i].id})" class="removebtn"><span style="margin-left: 8px;">remove from cart</span></button>` : `
                        <button onclick="addtocart(${product[i].id})" class="btn1"><img class="bag" src="pics/image.png"><span style="margin-left: 8px;">Add to cart</span></button>`}
                        <button class="btn2"><img src="pics/heart.png" alt=""></button>
                    </div>
                </div>
            </div>
    `
}
}
show(products)
const input = document.querySelector(".searchinput")
const searchbtn = document.querySelector(".searchbtn")
searchbtn.addEventListener("click" , function() {
  const searchedword = products.filter((product)=>{
    return product.title.toLowerCase().includes(input.value.toLowerCase())
  })
  c1.innerHTML=""
  searchedword.forEach(product => {
    c1.innerHTML += `
    <div class="card">
                <div class="cont2 c1">
                    <img class="phone" src="${product.image}">
                      <p class="iphone">${product.title}</p>
                      <p class="apple">${product.description}</p>
                      <p class="new">${product.price_after_sale}${product.currency}<span class="old">${product.old_price}${product.currency}</span></p>
                      <div style="display: flex;"> ${cartProducts.includes(product.id) ? `<button onclick="removefromcart(${product.id})" class="removebtn"><span style="margin-left: 8px;">remove from cart</span></button>` : `
                        <button onclick="addtocart(${product.id})" class="btn1"><img class="bag" src="pics/image.png"><span style="margin-left: 8px;">Add to cart</span></button>`}
                        <button class="btn2"><img src="pics/heart.png" alt=""></button>
                    </div>
                </div>
            </div>
    `
  })
})
const filter = document.querySelector(".filter")
const minimum = document.querySelector(".minimum")
const maximum = document.querySelector(".maximum")

filter.addEventListener("click", function(){
  const filtered = products.filter((product)=>{
    return product.price_after_sale >= minimum.value && product.price_after_sale <= maximum.value
  })
  c1.innerHTML = ""
  filtered.forEach(product =>{
    c1.innerHTML += `<div class="card">
                <div class="cont2 c1">
                    <img class="phone" src="${product.image}">
                      <p class="iphone">${product.title}</p>
                      <p class="apple">${product.description}</p>
                      <p class="new">${product.price_after_sale}${product.currency}<span class="old">${product.old_price}${product.currency}</span></p>
                      <div style="display: flex;"> ${cartProducts.includes(product.id) ? `<button onclick="removefromcart(${product.id})" class="removebtn"><span style="margin-left: 8px;">remove from cart</span></button>` : `
                        <button onclick="addtocart(${product.id})" class="btn1"><img class="bag" src="pics/image.png"><span style="margin-left: 8px;">Add to cart</span></button>`}
                        <button class="btn2"><img src="pics/heart.png" alt=""></button>
                    </div>
                </div>
            </div>`
  })
})