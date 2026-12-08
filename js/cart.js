
import {
  loadCartFromStorage,
  fetchCart,
  removeFromCart,
} from "./render-cart.js";
import { footerYear } from "./footer.js";
import { priceSummary } from "./calculate-price.js";

const cartList = document.querySelector(".cart-list");
const checkoutBtn = document.querySelector(".checkout-btn");
const checkoutBtnMsg = document.querySelector('.checkout-btn-msg');


const subTotal = document.getElementById('subtotal');
const shipping = document.getElementById('shipping');
const total = document.getElementById('total');

// --- FUNCTION ---
/**
 * Create cart list to display on page
 */
function displayCart() {
  const cart = fetchCart();
  if (cart.length === 0) {
    cartList.innerHTML =
      '<p class="cart-text">Cart is empty, go back and add products</p>';
    return;
  }

  cart.forEach((movie) => {
    const movieCard = document.createElement("article");
    movieCard.classList.add("movie-card");

    const link = document.createElement("a");
    link.href = `../product/index.html?id=${movie.id}`;

    const img = document.createElement("img");
    img.src = movie.image.url;
    img.alt = movie.image.alt;

    const movieInfo = document.createElement("div");
    movieInfo.classList.add("movie-info");
    const movieData = document.createElement("div");
    movieData.classList.add("movie-data");

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const price = document.createElement("p");
    price.classList.add("card-price");
    price.textContent = "kr. " + movie.price;

    const discountedPrice = document.createElement("p");
    discountedPrice.classList.add("card-discounted-price");
    discountedPrice.textContent = "kr. " + movie.discountedPrice;

    const onSale = movie.onSale;

    const quantity = document.createElement("span");
    quantity.textContent = "Quantity: " + movie.quantity;

    const button = document.createElement("button");
    button.classList.add("remove-btn");
    button.textContent = "Remove";

    link.appendChild(title);
    link.appendChild(price);
    link.appendChild(discountedPrice);
    movieInfo.appendChild(link);

    movieData.appendChild(img);
    movieData.appendChild(movieInfo);

    movieCard.appendChild(movieData);
    movieCard.appendChild(quantity);
    movieCard.appendChild(button);

    cartList.appendChild(movieCard);

    if (!onSale) {
      discountedPrice.textContent = "";
    } else {
      price.classList.add("on-sale");
    }
    /**
     * Remove movie button
     */
    button.addEventListener("click", () => {
      removeFromCart(movie.id, movieCard, quantity, cartList);
      priceSummary()
    });
  });
}
// --- EVENT LISTENER ---
/**
 * Checkout button
 */
checkoutBtn.addEventListener("click", () => {
  checkoutBtn.classList.add("clicked");
  const shoppingCart = fetchCart()
  if(shoppingCart.length >= 1){
  window.location.href = "index.html";
  }else{
    checkoutBtnMsg.innerHTML = '<p>Your cart is empty. Add a product to continue.</p>'
  }
});

// --- CALL ---
async function startSite() {
  try {
    loadCartFromStorage();
    displayCart();
    priceSummary();
    footerYear();
  } catch (error) {
    cartList.innerHTML='<p class="error-msg">Something went wrong, please try again later.</p>'
  }
}
startSite();
