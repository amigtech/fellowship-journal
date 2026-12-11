// Kiosk Inventory System

// List of items available in the kiosk
const items = [
  { name: "Rice", price: 2500, quantity: 10 },
  { name: "Beans", price: 1800, quantity: 4 },
  { name: "Milk", price: 1500, quantity: 8 },
  { name: "Sugar", price: 1200, quantity: 3 },
  { name: "Oil", price: 3000, quantity: 6 }
];

// Function to add more stock to an existing item
function restock(items, name, quantity) {

  // Search for the item by its name
  const item = items.find(product => product.name === name);

  // Check if the item exists
  if (!item) {
    return "Item not found";
  }

  // Check if the quantity is valid
  if (quantity <= 0) {
    return "Invalid quantity";
  }

  // Increase the available stock
  item.quantity += quantity;

  return `Restock successful. New ${name} quantity: ${item.quantity}`;
}

// Testing the restock function
console.log(restock(items, "Rice", 5));

console.log(restock(items, "Beans", 3));



// Function to sort items by price
function sortByPrice(items) {

  // Make a copy and arrange items by price
  return [...items].sort((a, b) => a.price - b.price);
}

// Testing the sorting function
console.log("Items from cheapest to dearest:");

console.log(sortByPrice(items));

// Display only the item names
console.log(sortByPrice(items).map(item => item.name));
