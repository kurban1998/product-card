import { products } from './product-cards.js';

showCards();

function showCards() {
  const numCards = prompt("Сколько карточек вывести?", 1);
  if (!Number(numCards) || numCards < 1 || numCards > 5) alert("некорректные данные");
  else renderCards(numCards);
}

function renderCards(num) {

  const productTemplate = document.getElementById('product-template');
  const productList = document.querySelector('.products');

  for (let i = 0; i < num; i++) {
    const productClone = productTemplate.content.cloneNode(true);
    productClone.querySelector(".product__image").src = products[i].image;
    productClone.querySelector(".product__info").textContent = products[i].info;
    productClone.querySelector(".product__description p").textContent = products[i].description;

    const compoundList = productClone.querySelector(".product__compound-list");

    products[i].compound.forEach(c => {
      const li = document.createElement('li');
      li.textContent = c;
      compoundList.appendChild(li);
    });

    productClone.querySelector(".product__price span").textContent = products[i].price;
    productList.appendChild(productClone);
  }
};

console.log(getProductDescr());

function getProductDescr() {
  return products.reduce((arr, product) => {
    arr.push({ [product.name]: product.description });
    return arr;
  }, []);
}