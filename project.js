
const loadallproduct = () => 
{
    fetch('www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita')
  .then(response => response.json())
  .then(data => {
    displayproducts(data)
  });
};

const displayproducts = (products) => {
    const productcontainer = document.getElementById("product-container");
    products.forEach(product => {
        console.log(product);
        const div = document.createElement("div");
        div.classList.add("cart");

        div.innerHTML= `
        <img class="cart-img" src= ${product.image} alt="" />
        <h3>${product.title}</h3>
        <h3>price: ${product.price}</h3>
        <p>${product.description.slice(0,50)}</p>
        <button onclick="singleproduct('${product.id}')">Details</button>
        <button onclick = "handeladdtocart('${product.title}',${product.price})">Add To Cart</button>

        `;
        productcontainer.appendChild(div);

    });
};

const handeladdtocart = (name,price) =>
{
    const cartcount = document.getElementById("count").innerText;
let convertedcount = parseInt(cartcount);

    convertedcount = convertedcount + 1;
    document.getElementById("count").innerText = convertedcount;
    console.log(convertedcount)
    const container = document.getElementById("cart-main-container");

    const div = document.createElement("div");
    div.classList.add("add-to-cart-price");
    div.innerHTML = `
    <p>${name.slice(0,10)}</P>
    <h3 class="price">${price}</h3>

    `
    container.appendChild(div);
    totalupdate();

};

const totalupdate = () =>
{
    const allprice = document.getElementsByClassName("price");
    let count = 0;
    for(const element of allprice)
    {
        count = count + parseFloat(element.innerText);
    }
    document.getElementById("total").innerText = count.toFixed(2);
};

const singleproduct = (id) => {
    console.log(id);
    fetch(`https://fakestoreapi.com/products/${id}`)
  .then(response => response.json())
  .then(data => console.log(data));
};

loadallproduct();