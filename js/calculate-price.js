import { fetchCart } from "./render-cart.js";


const subTotal = document.getElementById('subtotal');
const shipping = document.getElementById('shipping');
const total = document.getElementById('total');
const country = document.getElementById('country');
/**
 * Estimate shipping cost based on country
 */
const typeCountry = document.getElementById('typeCountry')
export function shippingAddress(){
  const shippingRates = {
      norway: 0,
      sweden: 50,
      denmark: 50,
      finland: 50,
      default: 200
    };

    //check if shipping is available
    if(!country){
      return 0;
    }

  const countryName = country.value;
    typeCountry.hidden = true;
    typeCountry.required = false;
  if(countryName === ""){
      return 0;
    }

    if(countryName === "other"){
      typeCountry.hidden = false;
      typeCountry.required = true;
    }

  return shippingRates[countryName] ?? shippingRates.default;
}
/**
 * Calculate price from products, shipping to total price. 
 */

export function priceSummary(){
  let cart = fetchCart()
  let shippingCost = shippingAddress()
  
  let totalSub = 0

  cart.forEach((product) => {
    if(product.onSale){
      totalSub += product.discountedPrice * product.quantity;
    }else{
      totalSub += product.price * product.quantity;
    }
  })
  const priceTotal = totalSub + shippingCost;

  subTotal.textContent = `Kr. ${totalSub.toFixed(2)}`;
  shipping.textContent = `Kr. ${shippingCost.toFixed(2)}`;
  total.textContent = `Kr. ${priceTotal.toFixed(2)}`
}