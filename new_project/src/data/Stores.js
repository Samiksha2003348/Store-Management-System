// src/data/stores.js

export const initialStores = [
  {
    storeName: "Raj Electronics",
    ownerEmail: "raj@gmail.com",   // must match the owner account email
    rating: [4, 5, 5],
    products: [
      { name: "LED TV", price: 15000 },
      { name: "Bluetooth Speaker", price: 2500 }
    ]
  },
  {
    storeName: "City Grocery Store",
    ownerEmail: "city@gmail.com",
    rating: [4, 4, 3],
    products: [
      { name: "Rice - 1kg", price: 60 },
      { name: "Milk - 1L", price: 55 }
    ]
  },
  {
    storeName: "Baker's Delight",
    ownerEmail: "baker@gmail.com",
    rating: [5, 4, 5, 5],
    products: [
      { name: "Chocolate Cake", price: 350 },
      { name: "Veg Puff", price: 30 }
    ]
  }
];
