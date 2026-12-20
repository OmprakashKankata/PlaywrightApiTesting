require('dotenv').config();

const { test, expect, request } = require('@playwright/test');

const BASE_URL = 'https://rahulshettyacademy.com/client';
const email = process.env.RSA_EMAIL;
const password = process.env.RSA_PASSWORD;
const productOrderedId = '6960ea76c941646b7a8b3dd5';
let apiContext;
let token;

test.beforeAll(async () => {
  if (!email || !password) {
    throw new Error('Set RSA_EMAIL and RSA_PASSWORD in .env before running this test.');
  }

  apiContext = await request.newContext();
  const loginResponse = await apiContext.post(`${BASE_URL}/api/ecom/auth/login`, {
    data: {
      userEmail: email,
      userPassword: password,
    },
  });

  expect(loginResponse.ok()).toBeTruthy();
  const loginBody = await loginResponse.json();
  expect(loginBody.token).toBeTruthy();
  token = loginBody.token;
});

test.afterAll(async () => {
  if (apiContext) {
    await apiContext.dispose();
  }
});

test('Create an order through the API and verify it in the web app', async ({ page }) => {
  const createOrderResponse = await apiContext.post(
    `${BASE_URL}/api/ecom/order/create-order`,
    {
      headers: { Authorization: token },
      data: {
        orders: [{
          country: 'India',
          productOrderedId,
        }],
      },
    }
  );

  expect(createOrderResponse.status()).toBe(201);
  const createOrderBody = await createOrderResponse.json();
  const [createdOrderId] = createOrderBody.orders || [];
  expect(createdOrderId).toBeTruthy();

  await page.addInitScript(value => {
    window.localStorage.setItem('token', value);
  }, token);
  await page.goto(`${BASE_URL}/client`);
  await page.locator("button[routerlink*='myorders']").click();

  const orderRow = page.locator('tbody tr').filter({ hasText: createdOrderId });
  await expect(orderRow).toBeVisible();
  await orderRow.locator('button').first().click();
  await expect(page.locator('.col-text')).toContainText(createdOrderId);
});
