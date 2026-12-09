const rubles = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});
const russianText = new Intl.Collator("ru");

function formatPrice(price) {
  return rubles.format(price);
}

function calculateDiscount(price, discountPercent) {
  return Math.round(price * discountPercent / 100);
}

function calculateFinalPrice(price, discountPercent) {
  return price - calculateDiscount(price, discountPercent);
}

function getProductPrice(product) {
  return calculateFinalPrice(product.price, product.discountPercent);
}

function getProductStatus(product) {
  return product.isAvailable ? "В наличии" : "Нет в наличии";
}

function createProductSummary(product) {
  return [product.title, formatPrice(getProductPrice(product)), getProductStatus(product)].join(" — ");
}
