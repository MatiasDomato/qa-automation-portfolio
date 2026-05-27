import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly productList: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productList  = page.locator('.inventory_item');
    this.cartIcon     = page.locator('.shopping_cart_link');
    this.cartBadge    = page.locator('.shopping_cart_badge');
    this.pageTitle    = page.getByRole('heading', { name: 'Products' });
  }

  // Agrega un producto por nombre exacto
  async addProductToCart(productName: string): Promise<void> {
    const product = this.page
      .locator('.inventory_item')
      .filter({ hasText: productName });

    await product
      .getByRole('button', { name: /add to cart/i })
      .click();
  }

  // Devuelve el precio de un producto
  async getProductPrice(productName: string): Promise<string> {
    const product = this.page
      .locator('.inventory_item')
      .filter({ hasText: productName });

    return await product.locator('.inventory_item_price').textContent() ?? '';
  }

  async goToCart(): Promise<void> {
    await this.cartIcon.click();
  }

  // Devuelve cuántos items hay en el carrito
  async getCartCount(): Promise<string> {
    return await this.cartBadge.textContent() ?? '0';
  }
}