import { APIRequestContext } from '@playwright/test';

const baseURL = 'https://conduit-api.bondaracademy.com/api';

export async function getUserToken(request: APIRequestContext): Promise<string> {
    const response = await request.post(`${baseURL}/users/login`, {
        data: { user: { email: process.env.USER_EMAIL as string, password: process.env.USER_PASSWORD as string } }
    });

    const tokenResponseJson = await response.json();
    const userToken=tokenResponseJson.user.token;
    return userToken
}
