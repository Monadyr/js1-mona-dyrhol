

// ---IMPORT---
import { allMovies, fetchMovies } from "./api.js";
import { renderMovies } from "./render.js";
import { loadCartFromStorage, addToCart } from "./render-cart.js";
import { footerYear } from "./footer.js";

// --- DOM ---
const productDetailInfo = document.querySelector(".product-detail-info");
const movieSection = document.querySelector(".movie-section");

// --- FUNCTIONS ---
/**
 * Render the movie info.
 */
function selectedMovie(movie) {
  productDetailInfo.innerHTML = "";

  const image = document.createElement("img");
  image.src = movie.image.url;
  image.alt = movie.image.alt;

  const infoContainer = document.createElement("div");
  infoContainer.classList.add("info-container");

  const movieData = document.createElement("div");
  movieData.classList.add("movie-data");

  const title = document.createElement("h1");
  title.textContent = movie.title;

  const genre = document.createElement("p");
  genre.textContent = `Genre: ${movie.genre}`;

  const rating = document.createElement("p");
  rating.textContent = `IMDb: ${movie.rating}`;

  const released = document.createElement("p");
  released.textContent = movie.released;

  const description = document.createElement("p");
  description.textContent = movie.description;

  const priceData = document.createElement("div");
  priceData.classList.add("price-data");

  const onSale = movie.onSale;

  const price = document.createElement("p");
  price.classList.add("price");
  price.innerHTML = movie.price;

  const discountedPrice = document.createElement("p");
  discountedPrice.classList.add("discounted-price");
  discountedPrice.innerHTML = movie.discountedPrice;

  const button = document.createElement("button");
  button.id = "addToCartBtn";
  button.classList.add("add-to-cart-btn");
  button.textContent = "Add to cart";

  movieData.appendChild(genre);
  movieData.appendChild(rating);
  movieData.appendChild(released);

  priceData.appendChild(price);
  priceData.appendChild(discountedPrice);

  infoContainer.appendChild(title);
  infoContainer.appendChild(movieData);
  infoContainer.appendChild(description);
  infoContainer.appendChild(priceData);
  infoContainer.appendChild(button);

  productDetailInfo.appendChild(image);
  productDetailInfo.appendChild(infoContainer);

  if (!onSale) {
    discountedPrice.textContent = "";
    price.innerHTML = `<span>Price: kr. </span>${movie.price}`;
  } else {
    price.classList.add("on-sale");
    discountedPrice.innerHTML = `<span>Now: kr. </span>${movie.discountedPrice}`;
    price.innerHTML = `<span>Before: kr. </span>${movie.price}`;
  }
  addToCart(movie, button);
}

function genreMatch(genre) {
  return allMovies.filter((movie) => movie.genre === genre);
}


// --- CALL ---

async function startSite() {
  productDetailInfo.innerHTML = '<div class="spinner" role="status" aria-live="polite"></div>'
   movieSection.innerHTML = '<div class="spinner" role="status" aria-live="polite"></div>'

  try {
    await fetchMovies();

    loadCartFromStorage();

    const params = new URLSearchParams(window.location.search);
    const movieId = params.get("id");

    const movie = allMovies.find((movie) => movie.id === movieId);
    // Moved movie check from selected movie.
      // checking if the movie exists before accessing.
    if (!movie) {
      productDetailInfo.innerHTML = "<p class='error-msg'>Woops... No movie was found</p>";
      movieSection.innerHTML= '';
    return;
    }

    selectedMovie(movie);

    const matchingMovies = genreMatch(movie.genre);

    renderMovies(matchingMovies, movieSection, '../product/index.html');

    footerYear();
  } catch (error) {
    productDetailInfo.innerHTML = "<p class='error-msg'>Woops... Something went wrong</p>";
    movieSection.innerHTML = "";
  }
}
startSite();
