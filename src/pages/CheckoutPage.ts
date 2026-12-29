import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  private readonly firstName = this.page.getByLabel("First Name");
  private readonly lastName = this.page.getByLabel("Last Name");
  private readonly postalCode = this.page.getByLabel("Zip/Postal Code");
  private readonly continueButton = this.page.getByRole("button", { name: "Continue" });
  private readonly overviewTitle = this.page.locator(".title");
  private readonly finishButton = this.page.getByRole("button", { name: "Finish" });
  private readonly confirmation = this.page.getByText("Thank you for your order!");

  constructor(page: Page) {
    super(page);
  }

  async enterInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fill(this.firstName, firstName);
    await this.fill(this.lastName, lastName);
    await this.fill(this.postalCode, postalCode);
  }

  async continue(): Promise<void> {
    await this.click(this.continueButton);
  }

  async expectOverview(): Promise<void> {
    await this.expectText(this.overviewTitle, "Checkout: Overview");
  }

  async finish(): Promise<void> {
    await this.click(this.finishButton);
  }

  async expectConfirmation(): Promise<void> {
    await this.expectVisible(this.confirmation);
  }
}
