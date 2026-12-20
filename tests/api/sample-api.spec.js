const { test, expect } = require('@playwright/test');

const AUTH_URL = 'https://restful-booker.herokuapp.com/auth';
const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

test.describe('API smoke tests', () => {
  test('POST /auth returns a token @smoke @api', async ({ request }) => {
    const response = await request.post(AUTH_URL, {
      data: {
        username: 'admin',
        password: 'password123',
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('token');
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('POST /posts creates a record @api', async ({ request }) => {
    const payload = {
      title: 'Playwright API Test',
      body: 'This request validates API creation flow.',
      userId: 1,
    };

    const response = await request.post(POSTS_URL, {
      data: payload,
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body).toHaveProperty('id');
    expect(typeof body.id).toBe('number');
  });
});
