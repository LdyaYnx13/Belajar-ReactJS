const STORAGE_KEY = "products";

const defaultProducts = [
  {
    id: 1,
    name: "Laptop",
    price: 8000000,
  },
  {
    id: 2,
    name: "Keyboard",
    price: 500000,
  },
  {
    id: 3,
    name: "Mouse",
    price: 250000,
  },
];

export const getProducts = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(defaultProducts)
    );

    return defaultProducts;
  }

  return JSON.parse(data);
};

export const saveProducts = (products) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(products)
  );
};