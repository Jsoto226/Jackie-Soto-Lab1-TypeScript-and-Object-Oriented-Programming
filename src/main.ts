console.log("Inventory tracker is running!");
import { Product } from "./models/Product";

const kit = new Product("KIT-001", "Fabric Kit", 50);
console.log("Product created:", kit.sku, kit.name);

console.log(kit.displayDetails());
console.log("Price with tax:", kit.getPriceWithTax());

import { PhysicalProduct } from "./models/PhysicalProducts";

const shippingKit = new PhysicalProduct("KIT-002", "Tote Bag Kit", 50, 2.5);
console.log(shippingKit.displayDetails());
console.log("Shipping weight:", shippingKit.formattedWeight);