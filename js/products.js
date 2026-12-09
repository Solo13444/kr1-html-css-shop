function getProductTitles(list) {
  return list.map((product) => product.title);
}

function getAvailableProducts(list) {
  return list.filter((product) => product.isAvailable);
}

function searchProducts(list, query) {
  const keyword = query.trim().toLocaleLowerCase("ru");
  return list.filter((product) => product.title.toLocaleLowerCase("ru").includes(keyword));
}

function filterProductsByCategory(list, category) {
  return category === "all" ? list : list.filter((product) => product.category === category);
}

function sortProductsByPrice(list, direction = 1) {
  return [...list].sort((a, b) => direction * (getProductPrice(a) - getProductPrice(b)));
}

function findProductById(list, id) {
  return list.find((product) => product.id === id);
}

function getProductById(id) {
  return findProductById(products, id);
}

function calculateTotalPrice(list) {
  return list.reduce((sum, product) => sum + getProductPrice(product), 0);
}

function countAvailableProducts(list) {
  return getAvailableProducts(list).length;
}

function calculateAveragePrice(list) {
  return list.length ? calculateTotalPrice(list) / list.length : 0;
}

function getPreparedProducts(list) {
  return list.map((product) => ({
    ...product,
    finalPrice: getProductPrice(product),
    status: getProductStatus(product),
    summary: createProductSummary(product)
  }));
}
