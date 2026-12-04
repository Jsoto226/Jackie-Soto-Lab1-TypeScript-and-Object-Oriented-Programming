import { calculateTax } from "./utils/taxCalculator";

import { DigitalProduct } from "./models/DigitalProducts";

console.log("Inventory tracker is running!");
import type { Product } from "./models/Product";

// const kit = new Product("KIT-001", "Fabric Kit", 50);
// console.log("Product created:", kit.sku, kit.name);

// console.log(kit.displayDetails());
// console.log("Price with tax:", kit.getPriceWithTax());

import { PhysicalProduct } from "./models/PhysicalProducts";

const shippingKit = new PhysicalProduct("KIT-002", "Tote Bag Kit", 50, 2.5);
// console.log(shippingKit.displayDetails());
console.log("Shipping weight:", shippingKit.formattedWeight);

const pattern = new DigitalProduct("PDF-001", "Tote Bag PDF Pattern", 12, 8);

console.log("Download size", pattern.formattedFileSize);
// console.log("Digital total:", pattern.getPriceWithTax().toFixed(2));

// console.log("Kit checkout total:", calculateTax(shippingKit).toFixed(2));
// console.log("PDF checkout total", calculateTax(pattern).toFixed(2));

const inventory: Product[] = [shippingKit, pattern];

for (const product of inventory) {
    console.log(product.displayDetails());
    console.log(`Final price: $${calculateTax(product).toFixed(2)}`);
}

console.log("PDF sale price:", pattern.applyDiscount(20).toFixed(2));

import { sortByName, sortByPrice } from "./utils/sortProducts";

console.log("First by name:", sortByName(inventory)[0]?.name);
console.log("First by price", sortByPrice(inventory)[0]?.name);

console.log("4 kits:", shippingKit.getBulkTotal(4).toFixed(2));
console.log("5 kits:", shippingKit.getBulkTotal(5).toFixed(2));