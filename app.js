// console.log("Hello, World!");
// console.log("This is a sample Node.js application.");

import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

const users = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
  { id: 3, name: 'Sam Wilson', email: 'sam.wilson@example.com' },
  { id: 4, name: 'Tom Riddle', email: 'tom.riddle@example.com' },
];

app.get("/users", (req, res) => {
  res.send(users);
});


const products = [
  { id: 1, name: 'Wireless Mouse', price: 29.99, category: 'Electronics', stock: 150 },
  { id: 2, name: 'Bluetooth Speaker', price: 49.99, category: 'Electronics', stock: 200 },
  { id: 3, name: 'Coffee Maker', price: 89.99, category: 'Home Appliances', stock: 80 },
  { id: 4, name: 'Gaming Keyboard', price: 99.99, category: 'Electronics', stock: 120 },
  { id: 5, name: 'LED Desk Lamp', price: 19.99, category: 'Furniture', stock: 180 },
  { id: 6, name: 'Portable Power Bank', price: 39.99, category: 'Electronics', stock: 250 },
  { id: 7, name: 'Smartphone Stand', price: 15.99, category: 'Accessories', stock: 350 },
  { id: 8, name: 'Instant Pot', price: 129.99, category: 'Home Appliances', stock: 50 },
  { id: 9, name: 'Electric Toothbrush', price: 39.99, category: 'Health & Beauty', stock: 100 },
  { id: 10, name: 'Air Purifier', price: 149.99, category: 'Home Appliances', stock: 60 },
  { id: 11, name: 'Laptop Sleeve', price: 19.99, category: 'Accessories', stock: 300 },
  { id: 12, name: 'Gaming Headset', price: 79.99, category: 'Electronics', stock: 85 },
  { id: 13, name: 'Yoga Mat', price: 25.99, category: 'Sports', stock: 150 },
  { id: 14, name: 'Noise Cancelling Headphones', price: 199.99, category: 'Electronics', stock: 40 },
  { id: 15, name: 'Microwave Oven', price: 199.99, category: 'Home Appliances', stock: 70 },
  { id: 16, name: 'Smart Watch', price: 149.99, category: 'Electronics', stock: 60 },
  { id: 17, name: 'Dumbbells Set', price: 59.99, category: 'Sports', stock: 120 },
  { id: 18, name: 'Electric Grill', price: 109.99, category: 'Home Appliances', stock: 45 },
  { id: 19, name: 'Fitness Tracker', price: 79.99, category: 'Electronics', stock: 110 },
  { id: 20, name: 'Electric Kettle', price: 39.99, category: 'Home Appliances', stock: 200 },
];

app.get("/product", (req, res) => {
  res.send(products);
});

app.get('/product/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);
  if (product) {
    res.send(product); // Return the specific product by ID
  } else {
    res.status(404).send('Product not found'); // If the product with the ID is not found
  }
});

// koi bhi cheez server pe chalaenge to wo ek specific port pe chalegi:
// extensions of VS code:"auto run command","auto correct","prettier code"

// youtube link:"Muhammad Faraz Yousuf"

// server creating using express:
// listen () method takes two things:(port,call back function)
 const port = 5000;

app.listen(port,()=>{
    console.log("server is starting");
    
})

