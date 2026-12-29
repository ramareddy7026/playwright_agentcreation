import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  private readonly username = this.page.getByPlaceholder("Username");
  private readonly password = this.page.getByPlaceholder("Password");
  private readonly loginButton = this.page.getByRole("button", { name: "Login" });
  private readonly error = this.page.locator("[data-test='error']");

  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.page.goto("https://www.saucedemo.com/");
  }

  async enterCredentials(username: string, password: string): Promise<void> {
    await this.fill(this.username, username);
    await this.fill(this.password, password);
  }

  async submit(): Promise<void> {
    await this.click(this.loginButton);
  }

  async expectLoginError(message: string): Promise<void> {
    await this.expectText(this.error, message);
  }

  async expectLoginPage(): Promise<void> {
    await this.expectVisible(this.username);
  }
}
