

import { loadCartFromStorage, fetchCart} from "./render-cart.js";
import { footerYear } from "./footer.js";
import { shippingAddress, priceSummary } from "./calculate-price.js";
// --- DOM ---
const cartList = document.querySelector(".cart-list");
const country = document.getElementById('country');
const checkoutForm = document.getElementById('checkout-form')
// --- FUNCTION ---
/**
 * Create cart list from localStorage from fetchCart to display on page
 */
function getCart(){
  const cart = fetchCart();

  cart.forEach((movie) => {
    const movieCard = document.createElement("article");
    movieCard.classList.add("movie-card");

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

    if (!onSale) {
      discountedPrice.textContent = "";
    } else {
      price.classList.add("on-sale");
    }

      movieInfo.appendChild(title);
      movieInfo.appendChild(price);
      movieInfo.appendChild(discountedPrice);

      movieData.appendChild(img);
      movieData.appendChild(movieInfo);

      movieCard.appendChild(movieData);
      movieCard.appendChild(quantity);

      cartList.appendChild(movieCard);
  })
}

// --- EVENT LISTENER ---
country.addEventListener('change', () => {
  priceSummary();
})
/**
 * Submit order, remove product from localStorage, and save the order in sessionStorage to render on confirmation page.
 */
checkoutForm.addEventListener('submit', (event)=>{
  event.preventDefault();
  const cart = fetchCart();
// Check if cart is empty and show an alert
  if(cart.length === 0){
    alert('Cart is empty. Go back and add a product');
    return;
  }

  sessionStorage.setItem('order', JSON.stringify(cart));
  localStorage.removeItem('cart')
  
  window.location.href = './confirmation/index.html';
})
// --- CALL ---
function startSite() {
  try {
    getCart()
    loadCartFromStorage()
    priceSummary()
    footerYear();
  } catch (error) {
    cartList.innerHTML='<p class="error-msg">Something went wrong, please try again later.</p>'
  }
}
startSite();
