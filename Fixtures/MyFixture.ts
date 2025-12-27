import { test as base } from '@playwright/test'
import { LoginClass } from '../Pages/LoginClass.spec'
import { PaymentPage } from '../Pages/PaymentPage.spec'

type MyFixtures = {
  login: LoginClass;
  payment: PaymentPage;
};

export const test = base.extend<MyFixtures>({
  login: async ({ page }, use) => {
    const loginPage = new LoginClass(page);
    await use(loginPage);
  },

  payment: async ({ page }, use) => {
  const paymentPage = new PaymentPage(page);
  await use(paymentPage);

}
});


export { expect } from '@playwright/test'
