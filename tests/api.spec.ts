import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test('API – server health check', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.message).toBe('Weather API Server');
});

test('API – get all weather data', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/api/weather`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.count).toBe(body.data.length);
});

test('API – get weather by city', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/api/weather/chennai`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.data.name.toLowerCase()).toBe('chennai');
});


test('API – invalid city returns 404', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/api/weather/unknowncity`);

  expect(response.status()).toBe(404);

  const body = await response.json();
  expect(body.success).toBe(false);
  expect(body.error).toContain('Weather data not found');
});

test('API – get weather by country', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/api/weather/country/India`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.success).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.count).toBe(body.data.length);
});

test('API – invalid country returns 404', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/api/weather/country/USA`);

  expect(response.status()).toBe(404);

  const body = await response.json();
  expect(body.success).toBe(false);
});

test('API – unknown route returns 404', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/api/unknown`);

  expect(response.status()).toBe(404);

  const body = await response.json();
  expect(body.success).toBe(false);
});



