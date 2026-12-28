import { chromium, expect, request } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const apiAuthFile = path.resolve(__dirname, '../.auth/userAuth.json');
const browserAuthFile = path.resolve(__dirname, './auth/user.json');
const appUrl = 'https://conduit.bondaracademy.com';

function hasBrowserAuthState(): boolean {
  if (!fs.existsSync(browserAuthFile) || fs.statSync(browserAuthFile).size === 0) {
    return false;
  }

  try {
    const state = JSON.parse(fs.readFileSync(browserAuthFile, 'utf-8'));
    return Array.isArray(state.origins) && state.origins.length > 0;
  } catch {
    return false;
  }
}

async function authSetup(): Promise<void> {
  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post('https://conduit-api.bondaracademy.com/api/users/login', {
    data: {
      user: {
        email: process.env.USER_EMAIL,
        password: process.env.USER_PASSWORD
      }
    }
  });
  const loginResponseBody= await loginResponse.json()
  console.log(loginResponseBody)
  expect(loginResponse.status()).toEqual(200);
  const { user } = await loginResponse.json();
  await apiContext.dispose();

  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(appUrl);
  await page.evaluate((token) => localStorage.setItem('jwtToken', token), user.token);

  fs.mkdirSync(path.dirname(apiAuthFile), { recursive: true });
  await context.storageState({ path: apiAuthFile });
  if (!hasBrowserAuthState()) {
    fs.mkdirSync(path.dirname(browserAuthFile), { recursive: true });
    await context.storageState({ path: browserAuthFile });
  }

  await browser.close();
}

export default authSetup;
