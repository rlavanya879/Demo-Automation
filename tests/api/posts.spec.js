const { test, expect } = require('@playwright/test');
 
test.describe('Posts API @regression', () => {
  test('GET a post returns the expected data', async ({ request }) => {
    const response = await request.get('/posts/1');
    expect(response.status()).toBe(200);
 
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body).toHaveProperty('title');
  });
 
  test('POST creates a post', async ({ request }) => {
    const response = await request.post('/posts', {
      data: { title: 'qa', body: 'playwright', userId: 1 },
    });
    expect(response.status()).toBe(201);
 
    const body = await response.json();
    expect(body.title).toBe('qa');
  });
});
