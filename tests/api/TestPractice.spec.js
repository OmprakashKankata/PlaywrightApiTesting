require('dotenv').config();

const { test, expect, request } = require('@playwright/test');

const BASE_URL = 'https://rahulshettyacademy.com/client';
const email = process.env.RSA_EMAIL;
const password = process.env.RSA_PASSWORD;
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

test('Create an order through the API', async () => {
  // Replace this with the productOrderedId shown in the request Payload.
  const productOrderedId = '6960ea76c941646b7a8b3dd5';

  const response = await apiContext.post(
    `${BASE_URL}/api/ecom/order/create-order`,
    {
      headers: { Authorization: token },
   data: {
  orders: [{
    country: 'India',
    productOrderedId,
  }],
}
    }
  );

  expect(response.status()).toBe(201);

  const body = await response.json();
  const [createdOrderId] = body.orders || [];
  expect(createdOrderId).toBeTruthy();
});