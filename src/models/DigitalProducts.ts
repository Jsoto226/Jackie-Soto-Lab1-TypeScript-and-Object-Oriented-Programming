import { Product } from "./Product";
import type { DiscountableProduct } from "./DiscountableProducts";

export class DigitalProduct extends Product {
  private fileSize: number;

  constructor(sku: string, name: string, price: number, fileSize: number) {
    super(sku, name, price);
    this.fileSize = fileSize;
  }

  get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }

  override getPriceWithTax(): number {
    return this.price;
  }
  applyDiscount(percent: number): number {
    return this.price * (1 - percent / 100);
  }
}

