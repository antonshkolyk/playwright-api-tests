import { APIRequestContext } from '@playwright/test';

const baseURL = 'https://conduit-api.bondaracademy.com/api';

export async function getUserToken(request: APIRequestContext): Promise<string> {
    const response = await request.post(`${baseURL}/users/login`, {
        data: { user: { email: 'ASTest123@test.com', password: 'Welcome2' } }
    });

    const tokenResponseJson = await response.json();
    const userToken=tokenResponseJson.user.token;
    return userToken
}
